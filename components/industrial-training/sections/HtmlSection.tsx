export default function HtmlSection({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
