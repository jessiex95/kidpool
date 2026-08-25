import type { PrivacyControl } from "./types";

// Seed content — a deliberately small set of controls we can stand behind.
// Every entry traces back to an official source (see verificationNote). If a
// real consumer-facing control couldn't be confirmed, we say so rather than
// guessing — see the Canva conversation_history / website_crawling entries.
//
// Researched against official help centers / privacy centers, August 2026.
// See /methodology for how we verify this content.

export const controls: PrivacyControl[] = [
  // ---------------------------------------------------------------- OpenAI
  {
    id: "openai-model-training",
    companySlug: "openai",
    product: "ChatGPT",
    category: "model_training",
    protectGoals: ["conversations", "writing_content"],
    title: "Model training opt-out",
    summary: "Control whether new conversations can be used to improve OpenAI's models.",
    whyItMatters:
      "Free, Plus, and Pro personal accounts are opted in to training by default. If you don't want what you type in ChatGPT used that way, this is the setting that governs it.",
    whatItDoes: [
      "Applies to new conversations going forward once you turn it off",
      "Works alongside Temporary Chat, which never saves or trains on a session",
    ],
    whatItDoesNot: [
      "Doesn't retroactively remove conversations already used in a completed training run",
      "Doesn't apply to Business, Enterprise, Edu, or API accounts — those are already excluded from training by default",
    ],
    actionType: "direct_setting",
    officialUrl: "https://help.openai.com/en/articles/7730893-data-controls-faq",
    officialUrlLabel: "OpenAI: Data Controls FAQ",
    instructions: [
      "Sign in at chatgpt.com",
      "Click your profile → Settings → Data Controls",
      "Turn off \"Improve the model for everyone\"",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "OpenAI Help Center, \"Data Controls FAQ.\" High confidence — corroborated across multiple official references.",
  },
  {
    id: "openai-chat-history",
    companySlug: "openai",
    product: "ChatGPT",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "Temporary Chat",
    summary: "Start conversations that never appear in history and are never used for training.",
    whyItMatters:
      "Some conversations you just don't want saved at all — Temporary Chat keeps them off your history and out of training.",
    whatItDoes: [
      "Keeps the conversation out of your history and Memory",
      "Excludes the conversation from model training",
    ],
    whatItDoesNot: [
      "Doesn't make the conversation anonymous — OpenAI can still retain it on the backend for up to 30 days for safety and legal review",
      "Doesn't delete conversations you've already saved elsewhere",
    ],
    actionType: "direct_setting",
    officialUrl: "https://help.openai.com/en/articles/8914046-temporary-chat-faq",
    officialUrlLabel: "OpenAI: Temporary Chat FAQ",
    instructions: [
      "Open a new chat in ChatGPT",
      "Select \"Temporary chat\" near the top of the chat window",
      "Chat proceeds without being saved to history",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "OpenAI Help Center, \"Temporary Chat FAQ.\" High confidence.",
  },
  {
    id: "openai-personal-data-request",
    companySlug: "openai",
    product: "OpenAI",
    category: "personal_data",
    protectGoals: ["personal_info", "conversations"],
    title: "Privacy portal: export or delete your data",
    summary: "Download your data, delete your account, or submit a formal data-rights request.",
    whyItMatters:
      "Beyond the training toggle, you can ask OpenAI directly to export or delete the personal data tied to your account.",
    whatItDoes: [
      "Lets you download a copy of your data",
      "Lets you delete your account or submit an access/deletion request",
    ],
    whatItDoesNot: [
      "Isn't instant — requests are reviewed and processed by OpenAI",
      "May be overridden by legal retention requirements, including active litigation holds",
    ],
    actionType: "privacy_request",
    officialUrl: "https://privacy.openai.com",
    officialUrlLabel: "OpenAI Privacy Portal",
    instructions: [
      "Go to privacy.openai.com and sign in",
      "Choose \"Download data,\" \"Delete account,\" or submit a rights request",
      "Verify your identity if prompted",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "OpenAI Help Center articles on account deletion and data removal, plus privacy.openai.com. Medium-high confidence.",
  },
  {
    id: "openai-crawling",
    companySlug: "openai",
    product: "OpenAI",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Block OpenAI's crawlers",
    summary: "Stop OpenAI's bots from crawling your website for training data.",
    whyItMatters:
      "If you publish a website, this keeps OpenAI's crawler from collecting it for training — but it's a site-level control, not an account setting.",
    whatItDoes: [
      "Disallowing GPTBot in robots.txt excludes your site from OpenAI's training crawls",
    ],
    whatItDoesNot: [
      "Doesn't remove content already collected before you added the rule",
      "Doesn't block OAI-SearchBot or ChatGPT-User, which serve search and live fetches and need separate rules",
      "Only works if you control the website",
    ],
    actionType: "technical_control",
    officialUrl: "https://developers.openai.com/api/docs/bots",
    officialUrlLabel: "OpenAI: crawler documentation",
    instructions: [
      "Open your website's robots.txt file",
      "Add \"User-agent: GPTBot\" then \"Disallow: /\"",
      "Publish the updated file",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "OpenAI developer documentation on crawlers. High confidence.",
  },

  // ------------------------------------------------------------- Anthropic
  {
    id: "anthropic-model-training",
    companySlug: "anthropic",
    product: "Claude",
    category: "model_training",
    protectGoals: ["conversations", "writing_content"],
    title: "Model training opt-out",
    summary: "Control whether your Claude conversations can be used to train Anthropic's models.",
    whyItMatters:
      "As of late 2025, consumer Claude conversations are included in training by default — this toggle turns that off and shortens data retention to 30 days.",
    whatItDoes: [
      "Applies to new and revisited conversations going forward",
      "Also reverts your data retention window to 30 days (from up to 5 years while training is on)",
    ],
    whatItDoesNot: [
      "Doesn't undo training already completed on prior conversations",
      "Doesn't exempt conversations flagged by Anthropic's safety systems, which may still be reviewed",
    ],
    actionType: "direct_setting",
    officialUrl: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings",
    officialUrlLabel: "Anthropic: model improvement privacy settings",
    instructions: [
      "Sign in at claude.ai",
      "Click your profile → Settings → Privacy",
      "Turn off \"Help improve Claude\"",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Anthropic Privacy Center article on model-improvement settings. High confidence.",
  },
  {
    id: "anthropic-incognito",
    companySlug: "anthropic",
    product: "Claude",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "Incognito chats",
    summary: "Start a conversation that isn't saved to history or used for training.",
    whyItMatters:
      "For a one-off conversation you don't want remembered, Incognito chat keeps it out of your history and Claude's memory.",
    whatItDoes: [
      "Excludes the conversation from chat history, memory, and training",
      "Excludes it from monthly recap features",
    ],
    whatItDoesNot: [
      "Doesn't anonymize you — your account and session are still tied to the request",
      "Is still retained on Anthropic's backend for about 30 days for safety and legal review",
    ],
    actionType: "direct_setting",
    officialUrl: "https://support.claude.com/en/articles/12260368-use-incognito-chats",
    officialUrlLabel: "Anthropic: Incognito chats",
    instructions: [
      "In Claude, start a new chat",
      "Click the incognito icon in the top-right corner",
      "Close the chat with the × when you're done",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Anthropic support article on Incognito chats. High confidence.",
  },
  {
    id: "anthropic-personal-data-request",
    companySlug: "anthropic",
    product: "Claude",
    category: "personal_data",
    protectGoals: ["personal_info", "conversations"],
    title: "Export or delete your data",
    summary: "Download your Claude data, delete individual conversations, or request account deletion.",
    whyItMatters:
      "You can self-serve export or delete conversations, and reach a person directly for anything the in-product tools don't cover.",
    whatItDoes: [
      "Lets you request a downloadable export of your data",
      "Lets you delete individual conversations or your account",
    ],
    whatItDoesNot: [
      "Self-serve tools don't cover every kind of request — broader data-rights requests go through privacy@anthropic.com",
      "Deleted conversations can take up to 30 days to fully clear from backend systems",
    ],
    actionType: "account_setting",
    officialUrl: "https://privacy.claude.com/en/collections/10672568-privacy-settings-controls",
    officialUrlLabel: "Anthropic Privacy Center: privacy settings & controls",
    instructions: [
      "In Claude, open Settings → Data",
      "Use \"Export data\" or delete a conversation from the sidebar",
      "For a full account deletion or broader request, email privacy@anthropic.com",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Anthropic Privacy Center collection on privacy settings. High confidence on location; medium on exact timelines.",
  },
  {
    id: "anthropic-crawling",
    companySlug: "anthropic",
    product: "Anthropic",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Block Anthropic's crawlers",
    summary: "Stop Anthropic's bots from crawling your website for training data.",
    whyItMatters:
      "If you publish a website, this keeps Anthropic's crawler from collecting it for training — a site-level control, not an account setting.",
    whatItDoes: [
      "Disallowing ClaudeBot in robots.txt excludes your site from Anthropic's training data",
    ],
    whatItDoesNot: [
      "Doesn't remove content already collected before you added the rule",
      "Doesn't block Claude-User or Claude-SearchBot, which need separate rules",
      "Only works if you control the website",
    ],
    actionType: "technical_control",
    officialUrl:
      "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
    officialUrlLabel: "Anthropic: web crawling support article",
    instructions: [
      "Open your website's robots.txt file",
      "Add \"User-agent: ClaudeBot\" then \"Disallow: /\"",
      "Publish the updated file",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Anthropic support article on web crawling. High confidence.",
  },

  // ---------------------------------------------------------------- Google
  {
    id: "google-gemini-apps-activity",
    companySlug: "google",
    product: "Gemini",
    category: "model_training",
    protectGoals: ["conversations"],
    title: "Gemini Apps Activity",
    summary: "Turn off saved activity to keep new conversations from being reviewed or used to improve Gemini.",
    whyItMatters:
      "This is the closest thing Google offers to a training opt-out for Gemini conversations, and it also lets you delete what's already saved.",
    whatItDoes: [
      "Stops new conversations from being saved to your activity",
      "Reduces what's eligible for human review and product improvement",
      "Lets you bulk-delete existing saved activity from the same page",
    ],
    whatItDoesNot: [
      "Doesn't create a hard guarantee — Google still retains conversations for up to 72 hours for service and safety processing even with activity off",
      "Doesn't control audio/video used for Gemini Live, which has a separate, off-by-default setting",
    ],
    actionType: "direct_setting",
    officialUrl: "https://myactivity.google.com/product/gemini",
    officialUrlLabel: "Google: Gemini Apps Activity",
    instructions: [
      "Go to Gemini Apps Activity in your Google Account",
      "Turn off \"Keep Activity\"",
      "Optionally delete existing activity from the same page",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Google support: \"Manage and delete your activity in Gemini Apps.\" High confidence on mechanics.",
  },
  {
    id: "google-temporary-chats",
    companySlug: "google",
    product: "Gemini",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "Temporary Chats",
    summary: "Start a chat that's automatically deleted after 72 hours and never used to train models.",
    whyItMatters:
      "For a one-off question you don't want saved, Temporary Chats skip your activity and history entirely.",
    whatItDoes: [
      "Isn't saved to Gemini Apps Activity or your recent chats",
      "Isn't used to personalize your experience or train Google's models",
    ],
    whatItDoesNot: [
      "Isn't available on Google Workspace (school or work) accounts — personal accounts only",
      "Is still retained for 72 hours before deletion, for abuse and safety response",
    ],
    actionType: "direct_setting",
    officialUrl: "https://support.google.com/gemini/answer/13594961",
    officialUrlLabel: "Google: Gemini Apps Privacy Hub",
    instructions: [
      "Open Gemini and click \"New chat\"",
      "Click the dashed-outline chat icon to turn on Temporary Chat",
      "The chat auto-deletes after 72 hours",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Google's Gemini Apps Privacy Hub support page. High confidence.",
  },
  {
    id: "google-data-privacy-hub",
    companySlug: "google",
    product: "Google Account",
    category: "personal_data",
    protectGoals: ["personal_info", "conversations"],
    title: "Data & privacy controls",
    summary: "Review, export, or delete the personal data connected to your Google Account.",
    whyItMatters:
      "Your Google Account has a central hub for exporting your data (Takeout) or deleting specific products' data.",
    whatItDoes: [
      "Lets you download a copy of your data across Google products",
      "Lets you delete specific activity categories or services",
    ],
    whatItDoesNot: [
      "Doesn't remove data from an AI training run that's already been completed",
      "Doesn't automatically stop future AI features from processing new activity",
    ],
    actionType: "account_setting",
    officialUrl: "https://myaccount.google.com/data-and-privacy",
    officialUrlLabel: "Google Account: Data & privacy",
    instructions: [
      "Go to your Google Account's Data & Privacy page",
      "Use \"Download your data\" to export, or select a category to delete",
      "Confirm your choice",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Google Account settings; long-standing, well-documented feature. High confidence.",
  },
  {
    id: "google-extended-crawling",
    companySlug: "google",
    product: "Google",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Opt your site out of Google's AI training",
    summary: "Keep Google-Extended from using your site's content to train Gemini and other AI models.",
    whyItMatters:
      "Google separated \"can Google index my site\" from \"can Google train AI on it\" — this control is the latter, and doesn't affect search.",
    whatItDoes: [
      "Blocking Google-Extended in robots.txt excludes your site from training Google's generative AI models",
    ],
    whatItDoesNot: [
      "Doesn't affect whether your site appears in Google Search — that's controlled separately by Googlebot rules",
      "Doesn't remove content already used before you added the rule",
      "Only works if you control the website",
    ],
    actionType: "technical_control",
    officialUrl: "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers",
    officialUrlLabel: "Google: crawlers overview (Google-Extended)",
    instructions: [
      "Open your website's robots.txt file",
      "Add \"User-agent: Google-Extended\" then \"Disallow: /\"",
      "Publish the updated file",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Google Search Central crawler documentation. Medium-high confidence.",
  },

  // ----------------------------------------------------------------- Meta
  {
    id: "meta-ai-data-settings",
    companySlug: "meta",
    product: "Meta AI",
    category: "model_training",
    protectGoals: ["personal_info", "writing_content", "photos_likeness"],
    title: "Object to use of your information for AI",
    summary: "Submit a request objecting to your personal information being used to train Meta's generative AI.",
    whyItMatters:
      "Meta provides a form to formally object, rather than a simple in-app toggle — how much it does for you can depend on where you live.",
    whatItDoes: [
      "Registers a documented objection tied to your account",
      "In the EU and UK, this is treated as a formal legal objection Meta has committed to honoring",
    ],
    whatItDoesNot: [
      "Outside the EU/UK, Meta does not commit to honoring the objection — it's a request, not a guaranteed opt-out",
      "Can't retroactively remove your information from an AI model already trained",
    ],
    actionType: "external_form",
    officialUrl: "https://www.facebook.com/help/contact/510058597920541",
    officialUrlLabel: "Meta: object to use of information for AI",
    instructions: [
      "Open Meta's data-and-AI request form",
      "Choose to access, delete, or object to use of your data for AI",
      "Add specifics if you're objecting to a particular case, then submit",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Meta Help Center and Meta's AI privacy guide. Medium-high confidence.",
  },
  {
    id: "meta-ai-conversation-history",
    companySlug: "meta",
    product: "Meta AI",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "Delete Meta AI conversations",
    summary: "Delete individual chats with Meta AI, or reset what it remembers.",
    whyItMatters:
      "Meta AI keeps a history of your conversations by default across its apps — you can review and clear it.",
    whatItDoes: [
      "Lets you delete a specific conversation from Facebook, Instagram, Messenger, or WhatsApp",
      "Lets you reset what Meta AI remembers using in-chat commands",
    ],
    whatItDoesNot: [
      "Doesn't turn off Meta AI itself — there's no single master switch across these apps",
      "Deleting a chat from view doesn't guarantee the underlying data is purged from Meta's backend",
    ],
    actionType: "direct_setting",
    officialUrl: "https://www.facebook.com/help/www/994963392422769",
    officialUrlLabel: "Meta: chat with Meta AI",
    instructions: [
      "Open a Meta AI conversation",
      "Use the menu on the chat to select Delete",
      "Or type \"/reset-ai\" in a chat to clear that AI's memory of it",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Meta Help Center article on chatting with Meta AI. Medium confidence.",
  },
  {
    id: "meta-privacy-center",
    companySlug: "meta",
    product: "Meta",
    category: "personal_data",
    protectGoals: ["personal_info"],
    title: "Privacy Center: access, download, delete",
    summary: "Download your Facebook or Instagram data, or manage account deletion.",
    whyItMatters:
      "Meta's Privacy Center is the central hub for exporting or deleting the data tied to your account.",
    whatItDoes: [
      "Lets you download a copy of your data",
      "Lets you manage or delete your account",
    ],
    whatItDoesNot: [
      "Is a general account-privacy tool, not AI-specific — it doesn't by itself stop content from being used for AI training",
    ],
    actionType: "account_setting",
    officialUrl: "https://www.facebook.com/privacy/guide/",
    officialUrlLabel: "Meta Privacy Center",
    instructions: [
      "Go to Settings & Privacy → Privacy Center",
      "Choose \"Your Information\" to download your data",
      "Follow the prompts for account deletion, if needed",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Meta Privacy Center, official hub. High confidence.",
  },
  {
    id: "meta-crawling",
    companySlug: "meta",
    product: "Meta",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Block Meta's AI crawler",
    summary: "Stop Meta's AI-training crawler from collecting your website's content.",
    whyItMatters:
      "If you publish a website, this keeps Meta's training crawler out — a site-level control, not an account setting.",
    whatItDoes: [
      "Disallowing meta-externalagent in robots.txt excludes your site from Meta's AI-training crawl",
    ],
    whatItDoesNot: [
      "Doesn't affect content already crawled before you added the rule",
      "Only works if you control the website",
    ],
    actionType: "technical_control",
    officialUrl: "https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers",
    officialUrlLabel: "Meta: web crawlers documentation",
    instructions: [
      "Open your website's robots.txt file",
      "Add \"User-agent: meta-externalagent\" then \"Disallow: /\"",
      "Don't apply the same rule to facebookexternalhit — that one handles link previews",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Meta developer documentation on web crawlers. Medium-high confidence.",
  },

  // ------------------------------------------------------------ Microsoft
  {
    id: "microsoft-model-training",
    companySlug: "microsoft",
    product: "Copilot",
    category: "model_training",
    protectGoals: ["conversations", "writing_content"],
    title: "Training on conversation activity",
    summary: "Stop your Copilot conversations from being used to train Microsoft's AI models.",
    whyItMatters:
      "This toggle is separate from personalization — turning it off stops your chats from training future models, whether or not you keep conversation memory on.",
    whatItDoes: [
      "Applies going forward once you turn it off",
      "Covers both text and, separately, voice conversations",
    ],
    whatItDoesNot: [
      "Doesn't delete conversations already used before you turned it off",
      "Doesn't clear your conversation history — that's a separate setting",
    ],
    actionType: "direct_setting",
    officialUrl:
      "https://support.microsoft.com/en-us/topic/microsoft-copilot-privacy-controls-8e479f27-6eb6-48c5-8d6a-c134062e2be6",
    officialUrlLabel: "Microsoft: Copilot privacy controls",
    instructions: [
      "In Copilot, open your profile icon",
      "Go to Settings → Privacy",
      "Turn off \"Training on conversation activity\"",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Microsoft Support: \"Microsoft Copilot privacy controls.\" Medium-high confidence.",
  },
  {
    id: "microsoft-conversation-history",
    companySlug: "microsoft",
    product: "Copilot",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "Export or delete Copilot history",
    summary: "Download or permanently delete your Copilot conversation history.",
    whyItMatters:
      "Microsoft keeps Copilot conversations for an extended period by default — this is how you clear them yourself.",
    whatItDoes: [
      "Lets you export your Copilot chat history",
      "Lets you delete individual conversations or all of them",
    ],
    whatItDoesNot: [
      "Doesn't happen automatically — conversations are retained (reportedly around 18 months) unless you delete them",
      "Deleting from your visible history may take time to clear backend copies",
    ],
    actionType: "direct_setting",
    officialUrl: "https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot",
    officialUrlLabel: "Microsoft: Copilot privacy FAQ",
    instructions: [
      "In Copilot, open your account menu",
      "Go to Privacy → \"Export or delete history\"",
      "Choose export or delete, then confirm",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Microsoft Support: \"Privacy FAQ for Microsoft Copilot.\" Medium confidence.",
  },
  {
    id: "microsoft-privacy-dashboard",
    companySlug: "microsoft",
    product: "Microsoft Account",
    category: "personal_data",
    protectGoals: ["personal_info", "conversations"],
    title: "Privacy dashboard: review & clear activity",
    summary: "See and delete the activity data tied to your Microsoft account, including Copilot use.",
    whyItMatters:
      "Microsoft's privacy dashboard is the central place to review what's stored across your account and remove it.",
    whatItDoes: [
      "Lets you view activity data linked to your account, organized by category",
      "Lets you download an export or delete specific activity",
    ],
    whatItDoesNot: [
      "Doesn't stop new activity from being generated as you keep using Copilot",
      "Deleted data can persist in backups for up to about 30 days before full removal",
    ],
    actionType: "account_setting",
    officialUrl: "https://account.microsoft.com/privacy",
    officialUrlLabel: "Microsoft Privacy Dashboard",
    instructions: [
      "Go to the Microsoft Privacy Dashboard",
      "Browse your activity by category",
      "Download an export, or delete specific items or all activity",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Microsoft's long-standing privacy dashboard. High confidence.",
  },
  {
    id: "microsoft-crawling",
    companySlug: "microsoft",
    product: "Bing / Copilot",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Exclude your site from Bing's AI training",
    summary: "Tag your pages so Bing and Copilot don't use them to train generative AI models.",
    whyItMatters:
      "Unlike other companies, Microsoft doesn't use a simple robots.txt disallow for this — it's a per-page (or site-wide) tag, which is more technical to set up.",
    whatItDoes: [
      "A \"noarchive\" robots meta tag or X-Robots-Tag header signals pages shouldn't be used to train Microsoft's generative AI",
    ],
    whatItDoesNot: [
      "Doesn't remove your pages from Bing search results — they stay indexed and shown",
      "Only works if you control the website and can edit page tags or response headers",
    ],
    actionType: "technical_control",
    officialUrl: "https://www.bing.com/webmasters/help/which-robots-metatags-does-bing-support-5198d240",
    officialUrlLabel: "Bing Webmaster Tools: supported robots meta tags",
    instructions: [
      "Add a robots meta tag with content=\"noarchive\" to page <head>s you want excluded",
      "Or set the X-Robots-Tag: noarchive HTTP header site-wide",
      "Pages remain indexed in Bing search but are excluded from AI training use",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Bing Webmaster Tools documentation. Medium confidence — this mechanism is less standardized than a robots.txt disallow; double-check before relying on it.",
  },

  // --------------------------------------------------------------- Adobe
  {
    id: "adobe-content-analysis",
    companySlug: "adobe",
    product: "Creative Cloud",
    category: "ai_content_usage",
    protectGoals: ["writing_content", "photos_likeness"],
    title: "Turn off content analysis",
    summary: "Stop your Creative Cloud and Document Cloud content from being analyzed to improve Adobe's products.",
    whyItMatters:
      "Adobe uses \"content analysis\" for machine-learning product improvements. Adobe states this analyzed content is not used to train Firefly, its generative AI — that's trained separately on licensed Adobe Stock and public-domain content.",
    whatItDoes: [
      "Applies to content in your Creative Cloud and Document Cloud account going forward",
    ],
    whatItDoesNot: [
      "Doesn't apply to content you've licensed to Adobe Stock as a contributor — that's governed by separate terms",
      "Doesn't affect Firefly's generative-model training, which Adobe says doesn't use this analyzed content in the first place",
    ],
    actionType: "direct_setting",
    officialUrl: "https://helpx.adobe.com/account/individual/terms-policies-and-regulations/content-analysis-faq.html",
    officialUrlLabel: "Adobe: content analysis FAQ",
    instructions: [
      "Sign in at account.adobe.com",
      "Go to Privacy → Privacy and personal data",
      "Turn off \"Content analysis\"",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Adobe Help Center content-analysis FAQ, and Adobe's official privacy opt-out hub. High confidence.",
  },
  {
    id: "adobe-do-not-train",
    companySlug: "adobe",
    product: "Adobe Content Authenticity",
    category: "ai_content_usage",
    protectGoals: ["writing_content", "photos_likeness"],
    title: "\"Do Not Train\" content preference",
    summary: "Attach a do-not-train signal to your files so generative AI systems know not to use them.",
    whyItMatters:
      "If you publish creative work, this lets you mark it as off-limits to AI training — though it's a signal, not an enforcement mechanism.",
    whatItDoes: [
      "Embeds a persistent generative-AI training preference in the file's Content Credentials metadata",
    ],
    whatItDoesNot: [
      "Doesn't force compliance — it relies on Adobe and any third parties that choose to respect Content Credentials",
      "Can be stripped if the file is re-saved or exported without preserving Content Credentials",
    ],
    actionType: "direct_setting",
    officialUrl:
      "https://helpx.adobe.com/creative-cloud/apps/adobe-content-authenticity/generative-ai-training-preferences.html",
    officialUrlLabel: "Adobe: generative AI training preferences",
    instructions: [
      "Open Adobe Content Authenticity or a supporting Creative Cloud app",
      "Open your file or profile settings",
      "Set the generative-AI training preference to \"Do not train\"",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Adobe Help Center article on generative AI training preferences. Medium-high confidence.",
  },
  {
    id: "adobe-personal-data-request",
    companySlug: "adobe",
    product: "Adobe",
    category: "personal_data",
    protectGoals: ["personal_info"],
    title: "Privacy opt-outs & data request",
    summary: "Manage Adobe's marketing, ad, and content-analysis opt-outs, or request access to your data.",
    whyItMatters:
      "Adobe centralizes several opt-out toggles in one place, and offers a direct email path for anything broader.",
    whatItDoes: [
      "Lets you manage marketing, cookie, and content-analysis opt-outs from one page",
      "Lets you reach Adobe's privacy team directly for access or deletion requests",
    ],
    whatItDoesNot: [
      "Doesn't instantly delete data Adobe is legally required to retain",
    ],
    actionType: "privacy_request",
    officialUrl: "https://www.adobe.com/privacy/opt-out.html",
    officialUrlLabel: "Adobe: privacy opt-outs",
    instructions: [
      "Go to Adobe's privacy opt-out page",
      "Review and adjust the listed toggles",
      "For a formal access or deletion request, email Adobe's Data Protection Officer at DPO@adobe.com",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Adobe's official privacy opt-out hub. High confidence.",
  },

  // ---------------------------------------------------------------- Canva
  {
    id: "canva-ai-training",
    companySlug: "canva",
    product: "Canva",
    category: "model_training",
    protectGoals: ["writing_content", "photos_likeness"],
    title: "AI training privacy settings",
    summary: "Control whether your usage data and content can be used to improve or train Canva's AI.",
    whyItMatters:
      "Free and Pro personal accounts have separate toggles for general AI improvement and for using your actual content to train AI models.",
    whatItDoes: [
      "Lets you turn off content use for AI training on personal accounts",
    ],
    whatItDoesNot: [
      "Doesn't apply to Teams, Business, Enterprise, or Education accounts — those never use member content for AI training in the first place",
      "We haven't independently confirmed whether this is on or off by default for your account — check the toggle's current state yourself",
    ],
    actionType: "direct_setting",
    officialUrl: "https://www.canva.com/help/manage-privacy-settings/",
    officialUrlLabel: "Canva Help Center: manage privacy settings",
    instructions: [
      "Sign in to Canva",
      "Go to Settings → Privacy",
      "Review and adjust the AI-related toggles",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Canva Help Center privacy settings page. Medium confidence — mechanism confirmed, default state has conflicting reports.",
  },
  {
    id: "canva-personal-data-request",
    companySlug: "canva",
    product: "Canva",
    category: "personal_data",
    protectGoals: ["personal_info"],
    title: "Delete your account or request your data",
    summary: "Permanently delete your Canva account, or reach Canva's privacy team for other requests.",
    whyItMatters:
      "Account deletion is self-serve with a grace period; broader data-rights requests go through Canva's privacy team directly.",
    whatItDoes: [
      "Lets you permanently delete your account, designs, and uploads",
      "Lets you email Canva's privacy team for access or correction requests",
    ],
    whatItDoesNot: [
      "Isn't instant — there's a 14-day grace period where logging back in cancels the deletion",
      "Doesn't retroactively remove content already used in any permitted AI training",
    ],
    actionType: "account_setting",
    officialUrl: "https://www.canva.com/help/delete-account/",
    officialUrlLabel: "Canva Help Center: delete your account",
    instructions: [
      "Log in to Canva and go to Settings → Account & security",
      "Select \"Delete your account\" and follow the prompts",
      "For other requests, email privacy@canva.com",
    ],
    lastVerified: "2026-08-25",
    verificationNote: "Canva Help Center account-deletion article. High confidence.",
  },
  {
    id: "canva-conversation-history",
    companySlug: "canva",
    product: "Canva",
    category: "conversation_history",
    protectGoals: ["conversations"],
    title: "AI conversation history",
    summary: "Canva's AI tools are single-shot design generators, not a persistent chat.",
    whyItMatters:
      "We looked for a Canva-specific \"chat history\" or temporary-conversation control, comparable to ChatGPT or Claude, and couldn't confirm one exists.",
    whatItDoes: [],
    whatItDoesNot: [
      "There's nothing to turn on here yet — Canva's Magic Studio tools don't keep a persistent AI conversation the way a chatbot does",
    ],
    actionType: "no_known_control",
    instructions: [],
    lastVerified: "2026-08-25",
    verificationNote: "No confirmed consumer control found as of August 2026. We'll update this if Canva adds one.",
  },
  {
    id: "canva-crawling",
    companySlug: "canva",
    product: "Canva",
    category: "website_crawling",
    protectGoals: ["website"],
    title: "Block Canva's AI crawler",
    summary: "Canva doesn't publish a named AI-training crawler with its own robots.txt opt-out.",
    whyItMatters:
      "Unlike OpenAI, Anthropic, Google, or Meta, Canva doesn't document a specific crawler user-agent for site owners to disallow.",
    whatItDoes: [],
    whatItDoesNot: [
      "There's no confirmed technical control here — we're not aware of a Canva crawler you can block the way you can GPTBot or ClaudeBot",
    ],
    actionType: "no_known_control",
    instructions: [],
    lastVerified: "2026-08-25",
    verificationNote: "No confirmed consumer or publisher control found as of August 2026.",
  },
];

export function getControlsForCompany(companySlug: string): PrivacyControl[] {
  return controls.filter((c) => c.companySlug === companySlug);
}

export function getControl(id: string): PrivacyControl | undefined {
  return controls.find((c) => c.id === id);
}
