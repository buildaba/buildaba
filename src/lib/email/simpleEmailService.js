import { AgentMail } from 'agentmail';

async function getAgentMailClient() {
  const hostname = import.meta.env.VITE_REPLIT_CONNECTORS_HOSTNAME || process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = import.meta.env.VITE_REPL_IDENTITY 
    ? 'repl ' + import.meta.env.VITE_REPL_IDENTITY 
    : process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : import.meta.env.VITE_WEB_REPL_RENEWAL
    ? 'depl ' + import.meta.env.VITE_WEB_REPL_RENEWAL
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!hostname || !xReplitToken) {
    console.error('Missing Replit credentials:', { hostname, hasToken: !!xReplitToken });
    throw new Error('Replit credentials not found');
  }

  const response = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=agentmail',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch AgentMail credentials');
  }

  const data = await response.json();
  const connectionSettings = data.items?.[0];

  if (!connectionSettings || !connectionSettings.settings.api_key) {
    throw new Error('AgentMail not connected');
  }

  return new AgentMail({
    baseUrl: "https://api.agentmail.to",
    apiKey: connectionSettings.settings.api_key
  });
}

function getWelcomeEmailTemplate(userData) {
  const { email, practiceModel, state } = userData;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Build ABA</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f9fafb;">
      <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
          <td align="center" style="padding: 40px 20px;">
            <table role="presentation" style="width: 100%; max-width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              
              <tr>
                <td style="padding: 40px 40px 20px;">
                  <h1 style="margin: 0 0 24px; font-size: 28px; font-weight: 700; color: #111827; line-height: 1.3;">
                    Welcome to Build ABA! 👋
                  </h1>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 20px;">
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    Hi there,
                  </p>
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    You just completed the Practice Model Assessment for Build ABA${practiceModel ? ` and discovered that the <strong>${practiceModel}</strong> model might be a great fit for you` : ''}!
                  </p>
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    This is the beginning of your journey to building an independent BCBA practice. Here's what you can do next:
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 24px;">
                  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #fef3c7; border-radius: 6px; padding: 20px;">
                    <tr>
                      <td>
                        <h2 style="margin: 0 0 12px; font-size: 18px; font-weight: 600; color: #92400e;">
                          🎯 Your Next Steps
                        </h2>
                        <ul style="margin: 0; padding-left: 20px; color: #92400e;">
                          <li style="margin-bottom: 8px;">Explore your personalized dashboard</li>
                          <li style="margin-bottom: 8px;">Download practice templates and tools</li>
                          <li style="margin-bottom: 8px;">${state ? `Review ${state}-specific compliance requirements` : 'Review your state compliance requirements'}</li>
                          <li style="margin-bottom: 0;">Start building your practice launch plan</li>
                        </ul>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 32px;" align="center">
                  <a href="${window.location.origin}/dashboard" style="display: inline-block; padding: 14px 32px; background-color: #f8d481; color: #000000; text-decoration: none; font-weight: 600; font-size: 16px; border-radius: 6px; text-align: center;">
                    Go to My Dashboard →
                  </a>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 32px; border-top: 1px solid #e5e7eb;">
                  <p style="margin: 24px 0 0; font-size: 14px; line-height: 1.6; color: #6b7280;">
                    Questions? Reply to this email - I read every message.<br>
                    <br>
                    Best,<br>
                    <strong>The Build ABA Team</strong>
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding: 20px 40px; background-color: #f9fafb; border-radius: 0 0 8px 8px;">
                  <p style="margin: 0; font-size: 12px; color: #9ca3af; text-align: center;">
                    Build ABA | Helping BCBAs Build Independent Practices<br>
                    <a href="${window.location.origin}/unsubscribe" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a>
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

export async function sendWelcomeEmail(userData) {
  try {
    const client = await getAgentMailClient();
    
    const inboxes = await client.inboxes.list();
    
    if (!inboxes || inboxes.length === 0) {
      throw new Error('No AgentMail inbox found. Please create an inbox in AgentMail dashboard.');
    }
    
    const inboxId = inboxes[0].id;
    
    const emailHtml = getWelcomeEmailTemplate(userData);
    
    const result = await client.inboxes.messages.send(inboxId, {
      to: userData.email,
      subject: userData.practiceModel 
        ? `Welcome to Build ABA - Your ${userData.practiceModel} Journey Starts Here`
        : 'Welcome to Build ABA - Let\'s Build Your Practice',
      html: emailHtml,
      text: `Welcome to Build ABA! You just completed the Practice Model Assessment${userData.practiceModel ? ` and discovered that the ${userData.practiceModel} model might be a great fit for you` : ''}. Visit your dashboard to get started: ${window.location.origin}/dashboard`
    });

    console.log('Welcome email sent successfully:', result);
    return { success: true, messageId: result.message_id };
    
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    return { success: false, error: error.message };
  }
}
