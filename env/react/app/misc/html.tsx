import parse, {
    domToReact,
    Element
} from "html-react-parser";
import type { HTMLReactParserOptions, DOMNode } from 'html-react-parser';
import { Link } from 'react-router';

export function stripHtml(html: string) {
    return html.replace(/<[^>]*>/g, '');
}


function isElement(node: DOMNode): node is Element {
    return (node as Element).type === "tag";
}

function getChildElements(node: Element, tagName: string): Element[] {
    return node.children.filter(
        (child): child is Element =>
            isElement(child) && child.name === tagName
    );
}

const options: HTMLReactParserOptions = {
    replace(domNode) {
        if (!isElement(domNode)) return;

        const { name, attribs, children } = domNode;
        const { href, title  } = attribs;
        const className = attribs['class'];

        // 1) Transform relative <a> → <Link>
        if (name === "a" && attribs?.href?.startsWith("/")) {
            // children is typed as ChildNode[], but domToReact wants DOMNode | DOMNode[]

            return (
                <Link to={href} title={title} className={className}>
                    {domToReact(children as unknown as DOMNode[], options)}
                </Link>
            );
        }

        // 2) Transform table → grid/cards
        if (name === "table") {
            // find <thead> and <tbody>
            const thead = children.find((c) => isElement(c) && c.name === 'thead') as
                | Element
                | undefined;

            const tbody = children.find((c) => isElement(c) && c.name === 'tbody') as
                | Element
                | undefined;

            if (!thead || !tbody) return;

            // assume single header row
            const headerRow = getChildElements(thead, 'tr')[0];
            if (!headerRow) return;

            const headerCells = getChildElements(headerRow, 'th');
            if (!headerCells.length) return;

            // collect body rows
            const bodyRows = getChildElements(tbody, 'tr');

            // columns[colIndex] = array of <td> elements for that column
            const columns: Element[][] = headerCells.map(() => []);

            for (const row of bodyRows) {
                const cells = getChildElements(row, 'td');
                cells.forEach((cell, colIndex) => {
                    if (colIndex < columns.length) {
                        columns[colIndex].push(cell);
                    }
                });
            }

            // Now render as grid of cards
            return (
                <div className="cms-2-cols">
                    {headerCells.map((headerCell, colIndex) => (
                        <div className="cms-field" key={colIndex}>
                            <div className="cms-field-label">
                                {domToReact(headerCell.children as DOMNode[], options)}
                            </div>
                            <ul className="cms-field-list">
                                {columns[colIndex].map((cell, rowIndex) => (
                                    <li className="cms-field-value" key={rowIndex}>
                                        {domToReact(cell.children as DOMNode[], options)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            );
        }

        return undefined;
    },
};

export function RichHtml({ html }: { html: string }) {

    const cleanHtml = html
        .replace(/\r/g, "")
        .replace(/<br[^>]*>/g, "<br />");

    return <div>{parse(cleanHtml, options)}</div>;
}