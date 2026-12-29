import * as runtime from "react/jsx-runtime";
import { translateProps } from "./translate-props.js";

export const Fragment = runtime.Fragment;
export const jsx = (type, props, key) => runtime.jsx(type, translateProps(type, props), key);
export const jsxs = (type, props, key) => runtime.jsxs(type, translateProps(type, props), key);
