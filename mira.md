
# Mira AI
## AI-Powered Online Threat Detection Assistant

Achievement: Second Prize

## 1. Introduction

Mira AI is an AI-powered security assistant designed to help users identify suspicious messages, links, and potential online threats.

As online communication becomes increasingly common, people frequently encounter suspicious messages, misleading information, phishing links, and potentially harmful content.

However, identifying these threats can be difficult, especially for users who do not have technical cybersecurity knowledge.

Mira AI combines Optical Character Recognition (OCR), AI-powered image analysis, URL extraction, and external threat intelligence to help users better understand potentially dangerous online content.

The system supports Burmese and English analysis, making security awareness more accessible to a wider range of users.

The project received Second Prize and represents my experience exploring the practical application of AI to a real-world problem.

## 2. The Problem

Online threats often rely on misleading communication and social engineering rather than sophisticated technical attacks.

Users may receive:
- Suspicious messages.
- Fake promotions.
- Fraudulent links.
- Impersonation attempts.
- Misleading images containing suspicious information.

Several challenges make these threats difficult to identify.

### Problem 1: Lack of Cybersecurity Awareness

Many users do not know how to distinguish legitimate messages from phishing attempts or fraudulent communication.

### Problem 2: Suspicious Content in Images

Threatening or misleading information may appear inside screenshots and images rather than ordinary text.

Traditional text-based analysis alone cannot process this information.

### Problem 3: Hidden or Misleading URLs

A message may contain a link that looks trustworthy but redirects users to a suspicious website.

Users may not know how to inspect URLs or verify their safety.

### Problem 4: Language Accessibility

Security explanations are not always accessible to users who primarily communicate in Burmese.

## 3. The Solution

Mira AI provides an accessible workflow for analyzing suspicious content.

Users can provide text, images, or content containing URLs.

The system processes the submitted information using different technologies.

### Analysis Workflow

User Input
    |
    +---- Text
    |
    +---- Image
    |
    +---- Suspicious URL
            |
            v
      Content Processing
            |
      +-----+------+
      |            |
      v            v
     OCR       Image Analysis
      |            |
      +------+-----+
             |
             v
        URL Extraction
             |
             v
       VirusTotal Check
             |
             v
       AI-Powered Analysis
             |
             v
       Burmese / English
          Results

The system combines information extracted from user input with available threat intelligence to provide understandable analysis.

The goal is not simply to label something suspicious, but to help users understand why they should be cautious.

## 4. System Architecture

Mira AI uses a multi-stage analysis workflow combining image processing, AI capabilities, URL extraction, and external security intelligence.

### Architecture Components

1. User Interface

Accepts user-submitted text, images, and suspicious content.

2. OCR Processing

Extracts readable text from uploaded images.

3. AI Vision Integration

Uses Gemini Vision to analyze visual content and help interpret suspicious information.

4. URL Extraction

Identifies URLs contained in submitted content.

5. Threat Intelligence Integration

Uses VirusTotal to check submitted URLs against available threat intelligence.

6. Result Generation

Combines analysis information into an understandable response in Burmese or English.

### External Integrations

- Gemini Vision API.
- VirusTotal API.
- OCR processing.
- URL extraction utilities.

## 5. Main Features

### A. Text Analysis

Users can submit suspicious messages for analysis.

The system examines the submitted content and helps identify potentially misleading or suspicious communication.

### B. Image-Based Analysis

Users can submit screenshots or images containing suspicious messages.

OCR extracts text from images, while Gemini Vision helps interpret visual information.

### C. URL Extraction

The system identifies URLs within submitted messages or extracted image text.

### D. Threat Intelligence Checking

Extracted URLs can be checked using VirusTotal to obtain available security intelligence.

### E. AI-Powered Explanation

AI analysis helps explain suspicious content in a more understandable format.

### F. Burmese and English Support

Users can receive explanations in Burmese or English.

This helps make cybersecurity information more accessible to users with different language preferences.

## 6. Technologies

AI and Image Processing:
- Gemini Vision API.
- OCR.

Cybersecurity Integration:
- VirusTotal API.
- URL Extraction.
- Threat Intelligence.

Application Development:
- Text Processing.
- API Integration.
- Image Processing.
- AI Response Processing.

Add the exact frontend, backend, programming languages, and deployment technologies used in the original project.

## 7. Technical Challenges

### Challenge 1: Processing Different Input Formats

Users may submit plain text, images, or suspicious URLs.

These formats require different processing approaches.

Solution:
Design a workflow that handles each input type and directs it to the appropriate processing stage.

### Challenge 2: Extracting Text from Images

Suspicious information is frequently shared through screenshots.

The application needs to extract readable text before additional analysis can occur.

Solution:
Integrate OCR to convert image content into text that can be processed further.

### Challenge 3: Combining AI and Threat Intelligence

AI-based interpretation and external threat intelligence provide different types of information.

AI can help understand context, while VirusTotal provides security-related URL intelligence.

Solution:
Combine these sources within a multi-stage analysis workflow instead of relying on a single source.

### Challenge 4: Making Results Understandable

Technical cybersecurity terminology can be difficult for ordinary users to understand.

Solution:
Provide clear explanations and Burmese/English output.

### Challenge 5: Handling Uncertain Threat Detection

AI-generated assessments and external threat intelligence should not automatically be treated as absolute proof that content is safe or malicious.

The application needs to communicate findings carefully and avoid misleading certainty.

## 8. Engineering Decisions

### Combining AI with External Security Intelligence

I used Gemini Vision for visual understanding and VirusTotal for URL-related threat intelligence.

The purpose is to combine contextual interpretation with security data rather than relying entirely on AI-generated conclusions.

### OCR Before Text Analysis

Image-based content must be converted into readable text before it can be processed through text-oriented analysis workflows.

### URL Extraction as a Separate Processing Stage

URLs deserve dedicated processing because a suspicious link may be embedded within an otherwise ordinary-looking message.

### Multilingual Output

Burmese and English support makes the application more accessible to its intended users.

### Multi-Stage Processing

Separating image processing, URL extraction, external security checks, and result generation makes the analysis workflow easier to understand and maintain.

## 9. Lessons Learned

Mira AI helped me understand how artificial intelligence can be applied to practical cybersecurity problems.

Through this project, I gained experience in:

- Integrating external AI APIs.
- Working with Gemini Vision.
- Understanding OCR workflows.
- Extracting information from images.
- Processing suspicious URLs.
- Integrating external threat intelligence.
- Combining multiple information sources.
- Designing accessible AI-powered applications.
- Communicating technical security information in understandable language.

The most important lesson was that AI applications become more useful when they solve a specific real-world problem rather than simply demonstrating an AI model.

Mira AI strengthened my understanding of how different technologies can work together to create a practical and accessible security assistant.
