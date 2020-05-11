export * from './axios';
export * from './theme';
export const convertJSOnToHTML = function (json, theme) {
    var html = '';
    json.blocks.forEach(function (block) {
        console.log(theme)
        switch (block.type) {
            case 'header':
                html += `<h${block.data.level} class="${theme.article["h" + block.data.level]}">${block.data.text}</h${block.data.level}>`;
                break;
            case 'paragraph':
                html += `<p class="${theme.article.paragraph}">${block.data.text}</p>`;
                break;
            case 'delimiter':
                html += `<hr class="${theme.article.delimiter}"/>`;
                break;
            case 'image':
                html += `<img class="img-fluid" src="${block.data.url}" title="${block.data.caption}" /><br /><em>${block.data.caption}</em>`;
                break;
            case 'list':
                html += '<ul>';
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