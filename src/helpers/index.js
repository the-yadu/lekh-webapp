export * from './axios';
export * from './theme';
export const convertJSOnToHTML = function (json) {
    let html = '';
    json.blocks.forEach(function (block) {
        switch (block.type) {
            case 'header':
                html += `<h${block.data.level} class="my-8">${block.data.text}</h${block.data.level}>`;
                break;
            case 'paragraph':
                html += `<p class="my-8">${block.data.text}</p>`;
                break;
            case 'delimiter':
                html += `<hr/>`;
                break;
            case 'code':
                html += `<pre class="my-8"><code>${(block.data.code).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;
                break;
            case 'image':
                html += `<img class="img-fluid" src="${block.data.file.url}" title="${block.data.caption}" /><div class="text-center w-full my-8 italics">${block.data.caption}</div>`;
                break;
            case 'quote':
                html += `<blockquote class="p-8 border-l-8 bg-gray-200 rounded-lg">
                    <p>${block.data.text}</p>
                    <small class="text-gray-500 italic">-- ${block.data.caption}</small>
                </blockquote>`;
                break;
            case 'embed':
                html += `<iframe class='my-8' height='${block.data.height}' src='${block.data.embed} 'scrolling='no' frameborder='no' allowtransparency='true' allowfullscreen='true' style='width: 100%;'></iframe>`;
                break;
            case 'list':
                html += `<${block.data.style.charAt(0)}l class="my-8 pl-8 ${block.data.style === 'ordered' ? 'list-decimal' : 'list-disc'}">`;
                block.data.items.forEach(function (li) {
                    html += `<li class="p-1">${li}</li>`;
                });
                html += `</${block.data.style.charAt(0)}l>`;
                break;
            default:
                console.log('Unknown block type', block.type);
                console.log(block);
                break;
        }
    });
    return html;
}