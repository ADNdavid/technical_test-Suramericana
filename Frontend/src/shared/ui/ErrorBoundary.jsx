import { Component } from 'react';
import './ErrorBoundary.css';
import './PixelButton.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h1>Unexpected error</h1>
          <p>The application encountered a problem.</p>
          <button className="pixel-button" onClick={this.handleReset}>
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
