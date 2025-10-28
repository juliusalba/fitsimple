Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { action, subscriptionId, planType } = await req.json();

        // Get PayPal credentials from environment
        const clientId = Deno.env.get('PAYPAL_CLIENT_ID');
        const clientSecret = Deno.env.get('PAYPAL_CLIENT_SECRET');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

        if (!clientId || !clientSecret) {
            throw new Error('PayPal credentials not configured');
        }

        // PayPal API base URL (use sandbox for testing)
        const paypalApiUrl = 'https://api-m.paypal.com'; // Production
        // const paypalApiUrl = 'https://api-m.sandbox.paypal.com'; // Sandbox for testing

        // Get PayPal access token
        const authResponse = await fetch(`${paypalApiUrl}/v1/oauth2/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `Basic ${btoa(`${clientId}:${clientSecret}`)}`
            },
            body: 'grant_type=client_credentials'
        });

        if (!authResponse.ok) {
            throw new Error('Failed to authenticate with PayPal');
        }

        const authData = await authResponse.json();
        const accessToken = authData.access_token;

        // Get user from auth header
        const authHeader = req.headers.get('authorization');
        if (!authHeader) {
            throw new Error('No authorization header');
        }

        const token = authHeader.replace('Bearer ', '');
        const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'apikey': serviceRoleKey
            }
        });

        if (!userResponse.ok) {
            throw new Error('Invalid token');
        }

        const userData = await userResponse.json();
        const userId = userData.id;

        // Handle different actions
        if (action === 'create_subscription') {
            // Create PayPal subscription
            // Plan IDs would be configured in PayPal dashboard
            const planIdMap: Record<string, string> = {
                'monthly': 'P-MONTHLY-PLAN-ID', // Replace with actual PayPal plan ID
                'lifetime': 'P-LIFETIME-PLAN-ID' // Replace with actual PayPal plan ID
            };

            const planId = planIdMap[planType];
            if (!planId) {
                throw new Error('Invalid plan type');
            }

            const subscriptionResponse = await fetch(`${paypalApiUrl}/v1/billing/subscriptions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                },
                body: JSON.stringify({
                    plan_id: planId,
                    application_context: {
                        brand_name: 'FitSimple',
                        locale: 'en-US',
                        user_action: 'SUBSCRIBE_NOW',
                        return_url: `${supabaseUrl}/subscription-success`,
                        cancel_url: `${supabaseUrl}/subscription-cancel`
                    }
                })
            });

            if (!subscriptionResponse.ok) {
                const errorText = await subscriptionResponse.text();
                throw new Error(`PayPal subscription creation failed: ${errorText}`);
            }

            const subscriptionData = await subscriptionResponse.json();

            return new Response(JSON.stringify({
                data: {
                    subscriptionId: subscriptionData.id,
                    approvalUrl: subscriptionData.links.find((link: any) => link.rel === 'approve')?.href
                }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });

        } else if (action === 'verify_subscription') {
            // Verify subscription status
            const verifyResponse = await fetch(`${paypalApiUrl}/v1/billing/subscriptions/${subscriptionId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`
                }
            });

            if (!verifyResponse.ok) {
                throw new Error('Failed to verify subscription');
            }

            const subscriptionData = await verifyResponse.json();
            const isActive = subscriptionData.status === 'ACTIVE';

            // Update user profile with subscription info
            if (isActive) {
                const updateResponse = await fetch(`${supabaseUrl}/rest/v1/user_profiles`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=representation'
                    },
                    body: JSON.stringify({
                        subscription_status: 'active',
                        subscription_plan: planType,
                        subscription_started_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    })
                });

                if (!updateResponse.ok) {
                    console.error('Failed to update user profile');
                }
            }

            return new Response(JSON.stringify({
                data: {
                    isActive,
                    status: subscriptionData.status,
                    nextBillingTime: subscriptionData.billing_info?.next_billing_time
                }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });

        } else {
            throw new Error('Invalid action');
        }

    } catch (error) {
        console.error('PayPal subscription error:', error);

        const errorResponse = {
            error: {
                code: 'PAYPAL_SUBSCRIPTION_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});
