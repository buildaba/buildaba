-- Seed Email Campaigns and Sequences
-- Run this in your Supabase SQL Editor to create initial campaigns

-- =====================================================
-- WELCOME CAMPAIGN (For new signups)
-- =====================================================
INSERT INTO email_campaigns (id, name, description, trigger_type, status)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Welcome Series', 'Welcome new BCBAs to Build ABA', 'signup', 'active')
ON CONFLICT (name) DO NOTHING;

-- Welcome Email Sequence
INSERT INTO email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
VALUES 
  -- Day 0: Immediate welcome
  (
    '00000000-0000-0000-0000-000000000001',
    1,
    0,
    'Welcome to Build ABA, {{firstName}}! 🎉',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">Welcome to Build ABA!</h1>
      <p>Hi {{firstName}},</p>
      <p>Welcome to Build ABA! We''re excited to support you on your journey to building your independent BCBA practice.</p>
      <p>Here''s what you can do right now:</p>
      <ul>
        <li><strong>Take the Practice Model Quiz</strong> - Discover which practice model best fits your goals and lifestyle</li>
        <li><strong>Explore Your Track Dashboard</strong> - Get personalized guidance for launching your practice in {{state}}</li>
        <li><strong>Browse the Toolkit</strong> - Access step-by-step guides for LLC formation, insurance, and more</li>
      </ul>
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/quiz" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">Take the Quiz →</a>
      </p>
      <p style="margin-top: 30px; color: #666;">
        Questions? Just reply to this email - we''re here to help!
      </p>
      <p>Cheers,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state"]',
    'active'
  ),
  
  -- Day 1: Getting started guide
  (
    '00000000-0000-0000-0000-000000000001',
    2,
    24,
    'Your First Steps to Launch in {{state}}',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">Getting Started in {{state}}</h1>
      <p>Hi {{firstName}},</p>
      <p>Ready to take your first steps toward launching your BCBA practice? Here''s where most BCBAs in {{state}} begin:</p>
      
      <h3 style="color: #000000;">Step 1: Choose Your Practice Model</h3>
      <p>If you haven''t already, <a href="https://buildaba.com/quiz" style="color: #000000;">take our quick quiz</a> to discover which practice model aligns with your goals.</p>
      
      <h3 style="color: #000000;">Step 2: Understand {{state}} Requirements</h3>
      <p>Every state has unique requirements for BCBA practices. Check your <a href="https://buildaba.com/compliance" style="color: #000000;">Compliance Guide</a> for {{state}}-specific regulations.</p>
      
      <h3 style="color: #000000;">Step 3: Form Your LLC</h3>
      <p>Most BCBAs start with an LLC for liability protection. Our <a href="https://buildaba.com/toolkit" style="color: #000000;">LLC Formation Guide</a> walks you through the process.</p>
      
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/dashboard" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">View Your Dashboard →</a>
      </p>
      
      <p style="margin-top: 30px; color: #666;">
        Tomorrow, I''ll share how BCBAs like you are successfully launching in {{state}}.
      </p>
      <p>Best,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state"]',
    'active'
  ),
  
  -- Day 3: Success stories + premium invitation
  (
    '00000000-0000-0000-0000-000000000001',
    3,
    72,
    'How BCBAs Are Launching Faster in {{state}}',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">Real BCBAs, Real Results</h1>
      <p>Hi {{firstName}},</p>
      <p>I wanted to share some inspiring stories from BCBAs who''ve successfully launched their practices:</p>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f8d481;">
        <p><strong>"Build ABA helped me go from overwhelmed to launching my parent coaching practice in 8 weeks. The state-specific guides were a game-changer."</strong></p>
        <p style="color: #666; font-size: 14px;">- Sarah M., BCaBA → BCBA, Parent Coaching Practice</p>
      </div>
      
      <p>Want to accelerate your launch? Build ABA Premium gives you:</p>
      <ul>
        <li>AI Practice Launch Assistant - Get instant answers to your specific questions</li>
        <li>Complete Toolkit Library - Ready-to-use templates, checklists, and guides</li>
        <li>Advanced Track Intelligence - Deep-dive into your ideal practice model</li>
        <li>State-Specific Compliance Roadmaps - Never worry about missing requirements</li>
      </ul>
      
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/premium" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">Explore Premium →</a>
      </p>
      
      <p style="margin-top: 30px; color: #666;">
        Your free account already gives you great tools - Premium just helps you move faster.
      </p>
      <p>Cheers,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state"]',
    'active'
  )
ON CONFLICT DO NOTHING;

-- =====================================================
-- PREMIUM ONBOARDING CAMPAIGN (For users who upgrade)
-- =====================================================
INSERT INTO email_campaigns (id, name, description, trigger_type, status)
VALUES 
  ('00000000-0000-0000-0000-000000000002', 'Premium Onboarding', 'Help premium members get the most value', 'premium_click', 'active')
ON CONFLICT (name) DO NOTHING;

-- Premium Onboarding Sequence
INSERT INTO email_sequences (campaign_id, sequence_order, delay_hours, subject_template, body_template, personalization_fields, status)
VALUES 
  -- Day 0: Welcome to Premium
  (
    '00000000-0000-0000-0000-000000000002',
    1,
    0,
    'Welcome to Build ABA Premium! Here''s What to Do First',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">🎉 You''re Now a Premium Member!</h1>
      <p>Hi {{firstName}},</p>
      <p>Welcome to Build ABA Premium! You now have access to everything you need to launch your {{practiceModel}} practice in {{state}}.</p>
      
      <h3 style="color: #000000;">Your Premium Tools:</h3>
      <ul>
        <li><strong>AI Practice Assistant</strong> - Get instant, personalized answers to your launch questions</li>
        <li><strong>Complete Toolkit</strong> - Download all templates, checklists, and guides</li>
        <li><strong>Deep Track Intelligence</strong> - Advanced insights for {{practiceModel}}</li>
        <li><strong>State Compliance Roadmap</strong> - Your complete {{state}}-specific launch plan</li>
      </ul>
      
      <h3 style="color: #000000;">Start Here:</h3>
      <p>1. <a href="https://buildaba.com/ai-assistant" style="color: #000000;">Chat with your AI Assistant</a> - Ask it about launching in {{state}}</p>
      <p>2. <a href="https://buildaba.com/toolkit" style="color: #000000;">Download your first template</a> - Start with the Business Plan Template</p>
      <p>3. <a href="https://buildaba.com/dashboard" style="color: #000000;">Review your Track Dashboard</a> - See your personalized roadmap</p>
      
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/ai-assistant" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">Start with AI Assistant →</a>
      </p>
      
      <p style="margin-top: 30px;">
        Questions about Premium? Just reply to this email - I''m here to help!
      </p>
      <p>Excited to support your launch,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state", "practiceModel"]',
    'active'
  ),
  
  -- Day 2: Feature spotlight - AI Assistant
  (
    '00000000-0000-0000-0000-000000000002',
    2,
    48,
    'How to Get the Most from Your AI Practice Assistant',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">Maximize Your AI Assistant</h1>
      <p>Hi {{firstName}},</p>
      <p>Your AI Practice Assistant is trained on Build ABA''s methodology and knows the specific requirements for {{practiceModel}} practices in {{state}}.</p>
      
      <h3 style="color: #000000;">Try asking questions like:</h3>
      <ul>
        <li>"What insurance policies do I need for a {{practiceModel}} practice in {{state}}?"</li>
        <li>"Walk me through LLC formation in {{state}}"</li>
        <li>"What are the BACB ethics considerations for {{practiceModel}}?"</li>
        <li>"How do I price my {{practiceModel}} services?"</li>
      </ul>
      
      <p>The more specific your questions, the better the guidance you''ll get!</p>
      
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/ai-assistant" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">Ask a Question Now →</a>
      </p>
      
      <p style="margin-top: 30px; color: #666;">
        Next, I''ll show you the must-have templates for your {{practiceModel}} practice.
      </p>
      <p>Best,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state", "practiceModel"]',
    'active'
  ),
  
  -- Day 5: Toolkit highlight
  (
    '00000000-0000-0000-0000-000000000002',
    3,
    120,
    'Essential Templates for Your {{practiceModel}} Practice',
    '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png" alt="Build ABA" style="width: 80px; height: auto;" />
      </div>
      <h1 style="color: #000000; font-size: 28px; margin-bottom: 20px;">Your Toolkit for {{practiceModel}}</h1>
      <p>Hi {{firstName}},</p>
      <p>You now have access to our complete library of templates and guides. Here are the must-haves for {{practiceModel}} practices:</p>
      
      <h3 style="color: #000000;">Start with These:</h3>
      <ol>
        <li><strong>Business Plan Template</strong> - Customize for {{state}} requirements</li>
        <li><strong>Service Agreement Template</strong> - BACB-compliant contracts</li>
        <li><strong>Insurance Checklist</strong> - Make sure you''re fully covered</li>
        <li><strong>Client Intake Forms</strong> - Professional and compliant</li>
        <li><strong>Financial Projections Spreadsheet</strong> - Plan your revenue</li>
      </ol>
      
      <p style="background: #f5f5f5; padding: 15px; border-left: 4px solid #f8d481; margin: 20px 0;">
        <strong>Pro Tip:</strong> Most BCBAs start by downloading the Business Plan Template and Insurance Checklist. These give you immediate clarity on next steps.
      </p>
      
      <p style="margin-top: 30px;">
        <a href="https://buildaba.com/toolkit" style="background-color: #f8d481; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600;">Browse All Templates →</a>
      </p>
      
      <p style="margin-top: 30px;">
        You''re making great progress! Keep going.
      </p>
      <p>Cheers,<br>The Build ABA Team</p>
    </div>',
    '["firstName", "state", "practiceModel"]',
    'active'
  )
ON CONFLICT DO NOTHING;

-- Grant necessary permissions
GRANT SELECT, INSERT, UPDATE ON email_campaigns TO authenticated;
GRANT SELECT, INSERT, UPDATE ON email_sequences TO authenticated;
GRANT SELECT, INSERT, UPDATE ON email_enrollments TO authenticated;
GRANT SELECT, INSERT, UPDATE ON email_queue TO authenticated;
GRANT SELECT, INSERT, UPDATE ON email_logs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON email_preferences TO authenticated;
