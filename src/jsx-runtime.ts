import { Fragment, createVNode } from "./index.ts";

export namespace JSX {
	export interface IntrinsicElements {
		[elemName: string]: unknown;
	}
	export interface ElementClass {
		render: unknown;
	}
	export interface ElementChildrenAttribute {
		children: unknown;
	}
}

export { createVNode as jsx, createVNode as jsxs, createVNode as jsxDEV, Fragment };
