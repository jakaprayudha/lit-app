import { LitElement, html, css } from "lit";

class TaskItem extends LitElement {
  static properties = {
    task: { type: Object },
  };

  static styles = css`
    .done {
      text-decoration: line-through;
      color: gray;
    }

    button {
      margin-left: 10px;
    }
  `;

  render() {
    return html`
      <div>
        <span class=${this.task.completed ? "done" : ""}>
          ${this.task.text}
        </span>

        <button @click=${this.toggle}>✔</button>
        <button @click=${this.remove}>❌</button>
      </div>
    `;
  }

  toggle() {
    this.dispatchEvent(
      new CustomEvent("toggle-task", {
        detail: this.task.id,
        bubbles: true,
        composed: true,
      }),
    );
  }

  remove() {
    this.dispatchEvent(
      new CustomEvent("delete-task", {
        detail: this.task.id,
        bubbles: true,
        composed: true,
      }),
    );
  }
}

customElements.define("task-item", TaskItem);
