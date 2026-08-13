import {
    htmlToText
} from 'html-to-text'

export function html_to_text(html){
    return htmlToText(html, {
        wordwrap: 100
    })
}
