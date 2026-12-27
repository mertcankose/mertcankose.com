/* The .sk-* styles live in index.html, which draws the same shape before any script arrives.
   Keep the markup here and there in step. */
const Skeleton = () => (
  <div className="sk-hero" role="status" aria-label="Loading">
    <div className="sk-text">
      <i className="sk" style={{ width: "9rem", height: "1.75rem" }} />
      <i className="sk sk-title" style={{ width: "78%" }} />
      <i className="sk sk-title" style={{ width: "92%" }} />
      <i className="sk sk-line" style={{ marginTop: "2rem", width: "82%" }} />
      <i className="sk sk-line" style={{ width: "88%" }} />
      <i className="sk sk-line" style={{ width: "54%" }} />
      <i className="sk sk-box" />
    </div>
    <svg className="sk-figure" viewBox="0 0 600 740" aria-hidden="true">
      <path d="M196 190C196 60 404 60 404 190C424 220 424 280 402 300C392 380 350 416 356 434Q400 446 442 484L430 740H170L158 484Q200 446 244 434C250 416 208 380 198 300C176 280 176 220 196 190Z" />
    </svg>
  </div>
);

export default Skeleton;
