---
layout: post
title: "Gemini's Decisions API Updated"
date: "2026-12-16T18:00:00"
categories: ["development"]
tags: ["generative ai","javascript"]
banner_image: /images/banners/arrows.jpg
permalink: /2026/12/16/geminis-decisions-api-updated
description: A quick note about the Decisions API and a new demo.
---

Last month I shared a quick note, and demo, about Google's new Decisions API: [A Quick Demo of Gemini's Decisions API](https://www.raymondcamden.com/2026/11/14/a-quick-demo-of-geminis-decisions-api). I won't rehash the content from that post, but the TLDR is that this API lets you get quick decisions (and answers) about your input without having to wait for a model to generate text. You pass a set of questions where each question has a specific type, pass your input data, and you get a quick result that answers those questions - emphasis on the quick.

Yesterday Google announced an update to this API with the release of the [Decision 2](https://aistudio.google.com/docs/models/gemini-decision-2) model. You can read the [announcement blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) for more information, but the main highlights are:

* Improved multimodal support
* Improved speed
* Improved accuracy

I had early access to this model so I thought I'd whip up a slightly better demo than my previous "cat image" one - a resume evaluator:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/gd1.jpg" loading="lazy" alt="Screenshot of demo" class="imgborder imgcenter">
</p>

After you select/drag and drop a resume, the app passes the data along with questions that focus on:

* Seniority level
* Primary skill 
* Skill depth
* Leadership/management experience
* Quantified impact

So for example, here's a resume of a person new to the industry:

<p>
<img src="https://static.raymondcamden.com/images/2026/12/gd2.jpg" loading="lazy" alt="Test with beginner resume" class="imgborder imgcenter">
</p>


The final questions were out of the viewport, but for both leadership/management and quantified impact, the result was No.

For a more advanced person, the difference is much more apparent. I shrunk the viewport a bit so it was easier to see all the results. 


<p>
<img src="https://static.raymondcamden.com/images/2026/12/gd3.jpg" loading="lazy" alt="Test with advanced resume" class="imgborder imgcenter">
</p>

What's most impressive about these results is that they are *incredibly* fast. My first test took 623ms and my second 461. In both cases, you also have to remember I'm uploading the PDF as well so that total is counting the upload time as well as response time. 

Code wise, I'll share everything at the end and the front end code isn't terribly important (although I'm once again using the free and awesome [EmbedPDF](https://www.embedpdf.com/) library for rendering the PDF) so let's focus on the back end. 

Most of the APIs I've used with Gemini have been really easy, and this is no different. The core REST call is just:

```js
const requestBody = {
    model: MODEL,
    input: [
        {
            type: 'document',
            data: base64Pdf,
            mime_type: 'application/pdf'
        }
    ],
    questions: RESUME_QUESTIONS
};

const startTime = performance.now();
const response = await fetch('https://generativelanguage.googleapis.com/v1beta/decisions', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY
    },
    body: JSON.stringify(requestBody)
});
```

The variable `RESUME_QUESTIONS` is the crucial bit and is what tells the model precisely what needs to be checked. Here's that definition:

```js
const RESUME_QUESTIONS = {
  experience_level: {
    type: 'choice',
    instructions:
      "What is the candidate's overall career seniority level based on years of experience, job titles, and scope of responsibilities?",
    criteria: {
      entry_junior:
        'Entry-level or junior (0-2 years, internships, early-career individual contributor).',
      mid_level:
        'Mid-level (3-5 years, independent execution and feature or project ownership).',
      senior:
        'Senior (6-10 years, owns complex systems or projects, mentors peers).',
      staff_lead_exec:
        'Staff, Principal, Architect, or Director+ (10+ years or org-wide technical or strategic leadership).',
      unclear:
        'Insufficient work history or the document is not a resume.'
    }
  },
  primary_domain: {
    type: 'choice',
    instructions:
      "What is the candidate's primary professional skill domain based on their work history and listed skills?",
    criteria: {
      software_engineering:
        'Software, web, mobile, backend, full-stack, or DevOps/cloud engineering.',
      data_ai:
        'Data science, machine learning, AI engineering, or analytics.',
      product_design:
        'Product management, UX/UI design, or user research.',
      business_operations:
        'Sales, marketing, finance, HR, operations, or general management.',
      other:
        'Another specialty outside these categories, or the document is not a resume.'
    }
  },
  skill_depth: {
    type: 'score',
    instructions:
      "Rate the depth of the candidate's demonstrated technical or specialized skill set based on concrete projects, tools, and outcomes.",
    criteria: [
      'No relevant specialized skills or tools evidenced.',
      'Basic familiarity, coursework, or keyword-only listings.',
      'Solid applied skills used in standard day-to-day roles.',
      'Strong hands-on depth across multiple tools or systems with clear impact.',
      'Deep mastery shown through architecting complex systems, major initiatives, talks, open source, or publications.'
    ]
  },
  leadership_experience: {
    type: 'noul',
    instructions:
      'Does the candidate have demonstrated team leadership, mentoring, or people/project management experience?',
    criteria: {
      true_description:
        'Managed direct reports, led teams or cross-functional initiatives, or formally mentored peers.',
      false_description:
        'Strictly individual contributor roles with no clear team leadership, management, or mentoring scope.'
    }
  },
  quantified_impact: {
    type: 'noul',
    instructions:
      'Does the resume back up experience with concrete, measurable outcomes (such as metrics, percentages, revenue, scale, or performance gains)?',
    criteria: {
      true_description:
        'Accomplishments include specific numbers, metrics, percentages, or measurable business or technical results.',
      false_description:
        'Descriptions are purely task- or responsibility-based without concrete metrics or measurable outcomes.'
    }
  }
};
```

There's a *huge* amount of detail here. You can see two choice questions, which filter to a specific choice, a score question which returns a value from 0 to X based on criteria, and finally the `noul` questions which are yes/no (true/false) questions. My little demo lets you display the raw JSON response and here's what the last test returned:

```json
{
  "answers": {
    "experience_level": {
      "confidence": 0.9920002570844334,
      "choice": "staff_lead_exec",
      "probabilities": {
        "staff_lead_exec": 0.9920002570844334,
        "unclear": 0.0008961773856919011,
        "senior": 0.003636354306143926,
        "entry_junior": 0.0014723338170508553,
        "mid_level": 0.0019948774066798065
      },
      "type": "choice"
    },
    "skill_depth": {
      "confidence": 0.8658352517942057,
      "score": 3.8418467587107843,
      "probabilities": {
        "0": 0.0003493598076647712,
        "1": 0.000787160844760119,
        "2": 0.0038520450544839704,
        "3": 0.14669022941530865,
        "4": 0.8483212048777825
      },
      "legend": {
        "0": "No relevant specialized skills or tools evidenced.",
        "1": "Basic familiarity, coursework, or keyword-only listings.",
        "2": "Solid applied skills used in standard day-to-day roles.",
        "3": "Strong hands-on depth across multiple tools or systems with clear impact.",
        "4": "Deep mastery shown through architecting complex systems, major initiatives, talks, open source, or publications."
      },
      "type": "score"
    },
    "quantified_impact": {
      "confidence": 0.9957413546463293,
      "noul": 0.9957413546463293,
      "type": "noul"
    },
    "leadership_experience": {
      "confidence": 0.9969937367179142,
      "noul": 0.9969937367179142,
      "type": "noul"
    },
    "primary_domain": {
      "confidence": 0.9534387752332991,
      "choice": "data_ai",
      "probabilities": {
        "software_engineering": 0.03874403740726113,
        "other": 0.002005858269881949,
        "data_ai": 0.9534387752332991,
        "business_operations": 0.003510715033106483,
        "product_design": 0.0023006140564513318
      },
      "type": "choice"
    }
  },
  "usage": {
    "total_tokens": 1996,
    "total_input_tokens": 1996,
    "input_tokens_by_modality": [
      {
        "modality": "text",
        "tokens": 1476
      },
      {
        "modality": "image",
        "tokens": 520
      }
    ],
    "total_output_tokens": 0
  }
}
```

I'm really excited about this API as it feels like it can replace my usual structured output response with the same result - but much quicker. Are you using this yet? Let me know in a comment below! You can check out the full code here: <https://github.com/cfjedimaster/ai-testingzone/tree/main/decisions_api_2>