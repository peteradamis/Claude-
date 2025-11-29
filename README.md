# 🧬 TrialAd AI - Clinical Trial Ad Generator

Transform clinical trial protocols into IRB-compliant Facebook ads in seconds. Built with Next.js 14, AI, and beautiful glassmorphism design.

![TrialAd AI](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

- **🚀 Lightning Fast**: Generate 10 ad variations in under 60 seconds
- **📄 Multi-Format Support**: Upload PDF or Word documents
- **🤖 Dual AI Providers**: Choose between OpenAI GPT-4 or Anthropic Claude
- **🎨 Customizable Output**: Control sentiment, image style, and tone
- **✅ IRB Compliant**: Automatically extracts approved language from protocols
- **📱 Meta Ready**: Export ads ready for Facebook/Instagram campaigns
- **💎 Beautiful UI**: Modern glassmorphism design with smooth animations

## 🎯 What It Does

1. **Upload** your clinical trial protocol or informed consent form (PDF/Word)
2. **AI Extracts** key information:
   - Study title
   - Compensation details
   - Time commitment
   - Eligibility criteria
   - Location
3. **Generates** 10 unique, IRB-compliant ad variations
4. **Export** to Meta Ads Manager or copy text directly

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- An API key from either:
  - [OpenAI](https://platform.openai.com/api-keys) (GPT-4), OR
  - [Anthropic](https://console.anthropic.com/) (Claude)

### Installation

1. **Install dependencies** (already done if you just set this up):
   ```bash
   npm install
   ```

2. **Set up your API key**:
   ```bash
   # Copy the example environment file
   cp .env.local.example .env.local

   # Edit .env.local and add your API key
   # You only need ONE of these:
   OPENAI_API_KEY=sk-...
   # OR
   ANTHROPIC_API_KEY=sk-ant-...
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 How to Use

### Step 1: Upload Your Protocol
- Drag and drop your protocol/ICF file (PDF or Word)
- Supports files up to 50MB

### Step 2: Customize Settings
Choose your preferences:
- **Tone**: Professional, Friendly, or Urgent
- **Image Style**: Templates, Stock Photos, AI-Generated, or Mixed
- **AI Provider**: OpenAI or Anthropic

### Step 3: Generate Ads
Click "Generate 10 Ads" and wait 30-60 seconds while AI:
- Analyzes your protocol
- Extracts key recruitment information
- Creates 10 unique ad variations

### Step 4: Export & Use
- Preview all ads in a beautiful grid
- Click any ad for full preview
- Copy text to clipboard
- Export individual ads or all at once
- Import into Meta Ads Manager

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with custom glassmorphism)
- **AI**: OpenAI GPT-4 & Anthropic Claude
- **Document Processing**: pdf-parse, mammoth
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
trial-ad-generator/
├── app/
│   ├── api/
│   │   └── process-protocol/    # API endpoint for protocol processing
│   ├── globals.css              # Global styles + glassmorphism
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page
├── components/
│   ├── UploadSection.tsx        # File upload + settings
│   └── AdGenerator.tsx          # Ad display + export
├── .env.local.example           # Environment variables template
└── README.md                    # This file
```

## 🔒 Privacy & Security

- All processing happens server-side
- Files are NOT stored permanently
- API keys stay in your environment variables
- No data is sent to third parties (except AI providers for processing)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 🎓 Use Cases

Perfect for:
- Clinical research coordinators
- Patient recruitment specialists
- Clinical trial marketing teams
- Research institutions
- CROs (Contract Research Organizations)

## ⚠️ Important Notes

- **IRB Compliance**: While this tool helps generate compliant ads, always have your IRB review final content before publishing
- **API Costs**: OpenAI and Anthropic charge per API call. Typical cost: ~$0.10-0.30 per protocol processed
- **File Size**: Keep protocols under 50MB for best performance
- **Accuracy**: AI extracts information based on document structure. Always verify extracted details

## 🤝 Contributing

This is a V1 product. Contributions welcome! Areas for improvement:
- Add actual image generation (DALL-E, Midjourney API)
- Direct Meta Ads API integration
- Multi-language support
- A/B testing recommendations
- Analytics dashboard

## 📝 License

MIT License - feel free to use for commercial or personal projects!

## 🆘 Troubleshooting

**"API key not configured" error**
- Make sure you renamed `.env.local.example` to `.env.local`
- Verify your API key is correct (starts with `sk-`)
- Restart the development server after adding environment variables

**"Failed to process protocol" error**
- Check file is valid PDF or Word document
- Ensure file isn't corrupted
- Try with a smaller file (under 10MB)

**Ads aren't generating**
- Verify your API key has credits/quota available
- Check browser console for detailed error messages
- Try switching AI providers in settings

## 💡 Tips for Best Results

1. **Use complete protocols**: More information = better ads
2. **Include ICF**: Informed consent forms have great patient-friendly language
3. **Try different sentiments**: Test all three tones to see what works best
4. **Mix image styles**: "Mixed" setting gives you the most variety
5. **Edit before publishing**: Use generated ads as a starting point, customize for your audience

---

Built with ❤️ for the clinical research community

**Questions?** Open an issue on GitHub or reach out!
