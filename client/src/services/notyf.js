import { Notyf } from "notyf";
import "notyf/notyf.min.css";

const notyf = new Notyf({
  duration: 2000,
  position: {
    x: "right",
    y: "bottom"
  }
});

export const notifySuccess = (msg) => notyf.success(msg);
export const notifyError = (msg) => notyf.error(msg);