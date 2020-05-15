export * from './axios';
export * from './theme';
export const convertJSOnToHTML = function (json) {
    var html = '';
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
            case 'image':
                html += `<img class="img-fluid" src="${block.data.file.url}" title="${block.data.caption}" /><div class="text-center w-full my-8 italics">${block.data.caption}</div>`;
                break;
            case 'list':
                html += '<ul class="my-8">';
                block.data.items.forEach(function (li) {
                    html += `<li>${li}</li>`;
                });
                html += '</ul>';
                break;
            default:
                console.log('Unknown block type', block.type);
                console.log(block);
                break;
        }
    });
    return html;
}