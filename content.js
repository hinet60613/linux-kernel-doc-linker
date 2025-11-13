
const urlRegex = /(Documentation\/[^\s<]+)/g;
const body = document.body;

if (body) {
  const newContent = body.innerHTML.replace(urlRegex, (match) => {
    const url = `https://www.kernel.org/doc/${match}`;
    return `<a href="${url}">${match}</a>`;
  });
  body.innerHTML = newContent;
}
