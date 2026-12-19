const one = selector => document.querySelector(selector);
const parts = [...document.querySelectorAll('.routine')];
const tabs = [...document.querySelectorAll('.tab')];
let index = 0;
function refresh() {
  const count = parts[index].querySelectorAll('[aria-pressed=true]').length;
  one('progress').value = count;
  one('output').textContent = count === 6 ? one('output').dataset.done : count + ' / 6';
}
tabs.forEach((tab,i) => tab.onclick = () => {
  index = i;
  tabs.forEach((t,j) => {
    t.setAttribute('aria-pressed',j===i);
    parts[j].hidden = i!==j;
  });
  one('#download').href = tab.dataset.pdf;
  refresh();
});
document.querySelectorAll('.step').forEach(button => button.onclick = () => {
  button.setAttribute('aria-pressed',button.getAttribute('aria-pressed') !== 'true');
  refresh();
});
one('#reset').onclick = () => {
  parts[index].querySelectorAll('.step').forEach(button => button.setAttribute('aria-pressed',false));
  refresh();
};
one('#share').onclick = async function() {
  const url = location.href.split('#')[0];
  try {
    if (navigator.share) await navigator.share({title:document.title,url});
    else {
      await navigator.clipboard.writeText(url);
      this.textContent = this.dataset.copied;
    }
  } catch(e) { if (e.name !== 'AbortError') window.prompt(document.title,url); }
};
one('select').onchange = e => location.href = e.target.value;
