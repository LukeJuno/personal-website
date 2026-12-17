export default function Wordmark({ stacked = false }) {
  return (
    <span className="wordmark-text" aria-hidden="true">
      {stacked ? (
        <>
          alexandra <em>colgan</em>
        </>
      ) : (
        "alexandra colgan"
      )}
    </span>
  );
}
