import { Component, type ReactNode } from "react";
import { text } from "../content";
import { BigButton, Card, ScreenFrame } from "../ui";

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
      <ScreenFrame>
        <Card>
          <h1>{text["error.title"]}</h1>
          <BigButton icon="play" onClick={this.retry}>{text["error.retry"]}</BigButton>
        </Card>
      </ScreenFrame>
    );
  }
}
