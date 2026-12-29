import {renderToString} from "react-dom/server";
import {HelmetProvider} from "react-helmet-async";
import Layout from "./Layout/Layout";
import Home from "./pages/Home/Home";

export function render() {
  const context = {};
  const body = renderToString(
    <HelmetProvider context={context}>
      <Layout><Home/></Layout>
    </HelmetProvider>
  );
  const {title, meta, link, script} = context.helmet;
  return {body, head: [title, meta, link, script].join("\n")};
}
