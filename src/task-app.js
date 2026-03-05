import { LitElement, html, css } from "lit";
import "./task-item.js";

class TaskApp extends LitElement {
  static properties = {
    tasks: { type: Array },
  };

  constructor() {
    super();
    this.tasks = [];
  }

  static styles = css`
    .container {
      max-width: 400px;
      margin: 40px auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
    }

    input {
      padding: 8px;
      width: 70%;
    }

    button {
      padding: 8px;
    }
  `;

  render() {
    return html`
      <div class="container">
        <h2>Task Manager 🚀</h2>

        <input id="taskInput" placeholder="Tambah task..." />
        <button @click=${this.addTask}>Tambah</button>

        <p>Total Task: ${this.tasks.length}</p>

        ${this.tasks.map(
          (task) => html` <task-item .task=${task}></task-item> `,
        )}
      </div>
    `;
  }

  addTask() {
    const input = this.renderRoot.querySelector("#taskInput");
    const text = input.value.trim();

    if (!text) return;

    this.tasks = [
      ...this.tasks,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ];

    input.value = "";
  }

  toggleTask(e) {
    const id = e.detail;

    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
  }

  deleteTask(e) {
    const id = e.detail;

    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("toggle-task", this.toggleTask);
    this.addEventListener("delete-task", this.deleteTask);
  }
}

customElements.define("task-app", TaskApp);
