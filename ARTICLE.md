# Designing for Clarity: How I Built an AI-Powered PhD Navigator to Silence the Noise
## A Design Engineering case study on using React and Gemini to solve cognitive overload.

![Flat lay of a sketchbook with wireframes next to a laptop running VS Code, clean and minimalist aesthetic](https://images.unsplash.com/photo-1555421689-d68471e189f2)

**By Mohit Johar**
*Product Design Engineer | UX Specialist | B.Eng & M.Eng Design*

---

### The Context: Drowning in Data, Starving for Insight
During my Master of Engineering Design at McMaster, I learned that the most critical part of any system isn't the backend logic—it's the **Human-Machine Interface (HMI)**. If the user can't process the signal, it’s just noise.

The "User Problem" for this project was personal. I watched a friend struggle with PhD applications. The process involves navigating three different education models (UK, Australia, Canada), hundreds of universities, and opaque funding rules.

**The Pain Point:** It wasn't a lack of information; it was **Cognitive Overload**.
The user was suffering from "Decision Fatigue" before they even wrote their first email.

As a Design Engineer, I saw this not just as a data problem, but as a **UX crisis**. The goal wasn't to build a search engine. It was to build a *compass*.

---

### The Process: From Empathy to Architecture

I applied a standard Design Thinking framework to the problem:

1.  **Empathize:** The user is anxious and overwhelmed.
2.  **Define:** The user needs to narrow down options, not expand them.
3.  **Ideate:** An interface that acts as a "curated funnel," ending in a tangible artifact.

> **"Good design removes the extraneous so the user can focus on the essential."**

My hypothesis was that by applying **Hick’s Law**—which states that the time it takes to make a decision increases with the number and complexity of choices—I could drastically improve the user's experience.

#### The "HMI" Angle
I decided on a hybrid interface:
*   **Structured Exploration:** A filtered card view for quick scanning (System 1 thinking).
*   **Conversational AI:** A chatbot for nuanced queries (System 2 thinking).

---

### The Build: Where Code Meets UX Principles

This is where the "Engineering" side of my background kicked in. I chose a stack that allowed for rapid iteration: **React + Vite** for the frontend and **Google Gemini** for the intelligence.

#### 1. The Chatbot: Designing for Trust
A common UX failure in AI apps is the "Hallucination Gap"—when the AI says something confident but wrong, destroying user trust.

To solve this, I used a technique called **Grounding**. In `Chatbot.tsx`, I didn't just let the AI "improvise." I fed it a strict diet of JSON data acting as a "Single Source of Truth."

```typescript
// components/Chatbot.tsx

// UX Decision: We limit the AI's "Creative License" to ensure accuracy.
const handleSendMessage = async (e: React.FormEvent) => {
    // ...

    // We inject the entire dataset into the context.
    // This turns the AI from a "Creative Writer" into a "Librarian."
    const universityDataString = JSON.stringify(universities);
    const phdModelsDataString = JSON.stringify(phdModels);

    const prompt = `You are an expert academic advisor...
    Your primary source of knowledge is the following JSON data...

    PhD Program Models Data: ${phdModelsDataString}
    Universities Data: ${universityDataString}

    User question: "${userInput}"`;

    // ... call Gemini API
};
```

**The UX Implication:** By constraining the AI, we paradoxically make it *more helpful*. The user feels safe knowing the advice is based on the same data they are seeing on the screen.

#### 2. The Artifact: Closing the Loop
In Design Engineering, we talk about "Closing the Loop." A digital experience feels unfinished if the user walks away empty-handed.

I implemented a feature that allows users to **Shortlist** universities and, crucially, **Download a PDF Report**. This transforms the session from "browsing" to "planning."

```typescript
// App.tsx

const downloadReportAsPDF = useCallback(() => {
    // UX Constraint: Don't let them download emptiness.
    if (shortlist.length === 0 && !notes.trim()) {
        alert("Your shortlist is empty.");
        return;
    }

    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();

    // Visual Hierarchy in the PDF mirrors the UI
    doc.setFontSize(22);
    doc.text("PhD Application Shortlist Report", 105, y, { align: 'center' });

    // We iterate through the user's curated selection
    shortlist.forEach(uni => {
        addSection('Details', `Country: ${uni.country} | QS Ranking: ${uni.qsRanking2025}`);
        // ...
    });

    doc.save("phd_navigator_report.pdf");
}, [shortlist, notes]);
```

**The UX Implication:** This feature provides **Closure**. It respects the user's time by giving them a permanent record of their effort.

---

### The Iteration: The "Messy Middle"
No design process is linear.

**The Trap:** I initially fell into the "Feature Creep" trap. I wanted real-time scraping, calendar integrations, and user accounts.

**The Failure:** The complexity exploded. The "Signal to Noise" ratio dropped. I was building a platform, not a tool.

**The Pivot:** I stripped it back. I realized that for a *personal* tool, **Latency is a UX killer**. By moving the data to a local JSON file (`universitiesData`) instead of fetching it from a slow backend, the UI became instant.

> **"Speed is a feature. Reliability is a feature."**

### Reflections & Future
This project reinforced my belief that **AI is the ultimate UX design tool**.

We often think of AI as a backend service, but in reality, it's a new layer of the **Human-Machine Interface**. It allows us to move from "Command-Based" interfaces (clicking buttons) to "Intent-Based" interfaces (stating goals).

**Future Improvements:**
*   **Voice HMI:** Integrating speech-to-text for a more natural "Advisory" session.
*   **Adaptive UI:** Using the AI to re-sort the university cards based on the chat conversation (e.g., if I ask about "Creative Writing," the list automatically filters).

**Call to Action:**
How are you using AI to reduce cognitive load in your products? Are we designing tools that help users *think*, or just tools that help users *click*? Let's discuss in the comments.

---
*Mohit Johar is a Product Design Engineer passionate about the intersection of Code, Design, and Human Behavior.*
