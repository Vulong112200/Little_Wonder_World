import { Component, type ReactNode } from "react";
import { text } from "../content";
import styles from "./App.module.css";

interface Props {
  onRetry: () => void;
  children: ReactNode;
}

/** Bé chỉ thấy lời mời chơi tiếp; React tự ghi chi tiết lỗi ra console. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  retry = () => {
    this.setState({ failed: false });
    this.props.onRetry();
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className={styles.screen}>
        <h1>{text["error.title"]}</h1>
        <button onClick={this.retry}>{text["error.retry"]}</button>
      </main>
    );
  }
}
