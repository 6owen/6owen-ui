export const paperCraftPreviewStyles = `
.paper-craft-demo { width:100%; box-sizing:border-box; padding:40px 28px; background-color:#3a5f4a; background-image:linear-gradient(to right,#56836866 1px,transparent 1px),linear-gradient(to bottom,#56836866 1px,transparent 1px); background-size:20px 20px; color:#fff; }
.paper-craft-receipt-demo { display:flex; justify-content:center; align-items:flex-start; min-height:400px; }
.paper-craft-receipt-demo .profile-receipt-intro img { mix-blend-mode:normal; filter:none; }
.paper-craft-receipt-demo.compact { height:260px; min-height:260px; padding:24px 12px 0; overflow:hidden; }
.paper-craft-receipt-demo.compact > article { flex-shrink:0; transform:scale(.78); transform-origin:top center; }
.paper-book-demo { min-height:400px; display:flex; flex-direction:column; justify-content:center; gap:24px; }
.paper-book-gallery { width:100%; min-width:0; }
.paper-book-demo p.paper-book-hint { margin:0; text-align:center; font-size:12px; color:#e5efdf; }
.paper-book-demo .paper-book-controls > span { color:#e5efdf; }
.paper-book-demo.compact { min-height:260px; height:260px; padding:24px 20px; overflow:hidden; }
.paper-book-demo.compact .paper-book-gallery { width:150px; margin-inline:auto; flex:none; }
.paper-book-demo.compact .paper-book-controls { display:none; }
.paper-book-project h2 { margin:0 0 12px; font-size:30px; line-height:1.25; font-weight:500; }
.paper-book-project p { margin:0 0 20px; font-size:16px; line-height:1.6; }
.paper-book-project .paper-book-date { font-size:12px; color:#737373; }
.paper-book-project a { color:inherit; text-decoration:underline; }
.paper-book-project-image { display:block; width:100%; height:100%; object-fit:contain; }
@media(max-width:540px) {
 .paper-craft-demo { padding:28px 16px; }
 .paper-book-demo { padding:24px 16px; }
}
`
