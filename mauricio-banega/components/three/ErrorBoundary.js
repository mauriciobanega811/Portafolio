"use client";

import { Component } from "react";

/**
 * Catches WebGL / three.js init failures so a broken GPU context or
 * missing WebGL support never blanks or crashes the whole page — it
 * silently falls back to the static markup passed as `fallback`.
 */
export default class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn("3D scene failed to render, falling back:", error);
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
