const ITEMS = [
  ["We don't diagnose.", "No diagnosis, no medicine advice, no change to treatment. We explain words and ranges."],
  ["Evidence comes first.", "A claim is only called supported or contradicted when a source we retrieved says so. Otherwise the answer is Insufficient evidence."],
  ["Facts and AI stay apart.", "Report values, source passages and AI explanations are labelled separately. You confirm each value against your original."],
  ["Your files.", "Uploads are read in memory and never stored. The text is sent to Anthropic's Claude to write the explanation, so avoid names and ID numbers. Use fictional or anonymised reports in this demo."],
];
export default function Safety() {
  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight">How we keep this safe</h1>
      <div className="mt-6 max-w-2xl space-y-6">
        {ITEMS.map(([h, t]) => (<div key={h}><h2 className="text-xl font-extrabold">{h}</h2><p className="text-mute">{t}</p></div>))}
      </div>
    </>
  );
}
