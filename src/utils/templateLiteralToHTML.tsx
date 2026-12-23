/* eslint-disable react/jsx-filename-extension */
/* eslint-disable react/no-danger */

const templateLiteralToHTML = (html: string): any => {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

export default templateLiteralToHTML;
