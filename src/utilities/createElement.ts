interface Attribues {
  class?: string;
  id?: string;
}

function createElement(
  type: string,
  attribues: Attribues = {},
  content: string = ""
): HTMLElement {
  const element: HTMLElement = document.createElement(type);

  for (const [key, value] of Object.entries(attribues)) {
    element.setAttribute(key, value);
  }

  element.innerHTML = content;

  return element;
}

export default createElement;
