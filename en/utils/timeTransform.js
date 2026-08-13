export function timestampToTime(timestamp) {
    var date = new Date(timestamp);
    var Y = date.getFullYear() + '-';
    var M = (date.getMonth() - 0 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
    var D = (date.getDate() - 0 < 10 ? '0' + date.getDate() : date.getDate()) + '-';
    var h = (date.getHours() - 0 < 10 ? '0' + date.getHours() : date.getHours()) + ':';
    var m = (date.getMinutes() - 0 < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
    var s = (date.getSeconds() - 0 < 10 ? '0' + date.getSeconds() : date.getSeconds());
    return Y + M + D + h + m + s;
}


export function timeToTimestamp(time) {
    return new Date(time).getTime();
}

export function timestampToTime_YMD(timestamp) {
    var date = new Date(timestamp);
    var Y = date.getFullYear() + '-';
    var M = (date.getMonth() - 0 < 9 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
    var D = (date.getDate() - 0 < 10 ? '0' + date.getDate() : date.getDate());
    return Y + M + D;
}