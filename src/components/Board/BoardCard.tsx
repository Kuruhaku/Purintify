export default function BoardCard() {
  return (
    <>
      <div className="card-container card-feature flex flex-col gap-2">
        <div className="card-header-container">
          <h1>When Requesting user detials the service should retun prio info</h1>
        </div>

        <div className="card-tags-container">
          <div className="bg-timeline-thinking inline-block rounded px-2 py-1">
            <h1>TODO</h1>
          </div>
        </div>

        <div className="card-subtags-container flex flex-row justify-between">
          <div>
            <p>Placeholder</p>
          </div>
          <p>TIS-37</p>
        </div>
      </div>
    </>
  );
}
