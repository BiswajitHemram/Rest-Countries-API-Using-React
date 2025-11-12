import { useRouteError } from "react-router-dom";

export default function ErrorPage({message}) {
  const error = useRouteError();

  return (
    <div id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{error?.status } {error?.statusText || error?.message || message}</i>
      </p>
    </div>
  );
}
