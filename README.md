# Teacher's Book Assistant 📚✨

An AI-powered tool that automatically generates educational materials like summaries, quizzes, and discussion questions from any Russian-language book text. This app helps teachers save time and create engaging lessons.

---

### 🎥 Live Demo & Screenshots

**https://aistudio.google.com/apps/drive/1DsQCsh0isY4IcNkU3UGzsyX5hb0z_OTb?showPreview=true&showAssistant=true**

*Hint: After deploying your app to a service like Vercel or Netlify, add the public URL here.*

![App Screenshot](https://raw.githubusercontent.com/user/repo/main/screenshot.png)
*Hint: Add a screenshot of the application's results view and replace the placeholder link above. You can name the file `screenshot.png` and place it in your repository.*

---

### 🎯 The Problem & The Solution

Educators, especially literature teachers, spend countless hours manually preparing materials for each book they teach. This includes writing chapter summaries, creating vocabulary lists, developing discussion prompts, and designing quizzes. This process is repetitive and time-consuming, taking away valuable time that could be spent on more impactful teaching activities.

**Teacher's Book Assistant** leverages the power of Google's Gemini API to automate this entire process. By simply uploading a book's text file, a teacher instantly receives a comprehensive set of ready-to-use materials for every chapter, including:
-   Concise summaries
-   Key vocabulary with definitions
-   Critical thinking discussion questions
-   Fill-in-the-blank quizzes
-   Lists of characters and locations

This allows educators to focus on teaching, not on tedious paperwork.

---

### ✨ Key Features

-   **Automatic Chapter Splitting:** Intelligently divides the raw text into distinct chapters based on common heading patterns.
-   **Multi-Faceted Analysis:** Generates 5 different types of educational content per chapter.
-   **Structured JSON Output:** Uses Gemini's JSON mode for reliable, structured data generation, ensuring consistency and preventing errors.
-   **Interactive UI:** A clean, tab-based interface to easily navigate the generated materials.
-   **Data Export:** Allows exporting all generated materials (summaries, keywords, questions, etc.) to CSV or JSON for offline use.

---

### 🛠️ Tech Stack

-   **Frontend:** React, TypeScript, Tailwind CSS
-   **AI Model:** Google Gemini (`gemini-2.5-flash`)
-   **Core Logic:** `@google/genai` SDK

---

### ⚙️ How It Works

The application follows a simple but effective pipeline:

1.  **File Upload:** The user uploads a `.txt` file containing the book's text.
2.  **Text Preprocessing:** The `splitIntoChapters` function in `services/geminiService.ts` parses the text, splitting it into chapters. If no chapters are found, it treats the entire book as a single unit.
3.  **Concurrent API Calls:** The app sends parallel requests to the Gemini API for each chapter using `Promise.all` for efficiency.
4.  **Prompt Engineering & JSON Schema:** A detailed prompt instructs the model to act as a "Teacher's Assistant". A strict JSON schema is provided to ensure the model's response is structured, predictable, and easily parsable.
5.  **Response Parsing:** The application safely parses the JSON response for each chapter.
6.  **Dynamic Rendering:** React components dynamically render the structured data into an intuitive, tabbed user interface.

---

### 🚀 Local Development

This project uses a modern web development setup that requires **no local installation or build step**.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Open the application:**
    Simply open the `index.html` file in your web browser. The project uses ES modules and an import map to load dependencies directly from a CDN.

3.  **Set up your API Key:**
    This project requires a Google Gemini API key. The application is designed to read the key from `process.env.API_KEY`. When you deploy this project to a hosting service like **Vercel**, **Netlify**, or **Google Cloud**, you must set an environment variable named `API_KEY` with your key's value in the project settings. For local development without a server, this will not work out of the box.

---

### 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
