// 获取文件流
export const getFileStream = (id) => {
    return `/api/itemFile/api/view?id=${id}`
}

// 下载文件
export const downloadFile = (id) => {
    return `/api/itemFile/api/download?id=${id}`
}

// 获取工具列表
export const getToolsPages = (pageNo = 1, pageSize = 9) => {
    return http.post({
        url: `/support/software/api/pageList`,
        body: {
            pageNo,
            pageSize
        }
    });
}

// 获取工具详情
export const getToolsDetailById = (id) => {
    return http.get({
        url: `/support/software/api/get`,
        query: {
            id
        }
    });
}

// 获取资料列表
export const getMaterialList = (data) => {
    return http.post({
        url: `/support/documentation/api/pageList`,
        body: data
    });
}

// 获取资料详情
export const getMaterialDetailById = (id) => {
    return http.get({
        url: `/support/documentation/api/get`,
        query: {
            id
        }
    });
}

// 获取固件列表
export const getFirmwareList = (data) => {
    return http.post({
        url: `/support/firmware/api/pageList`,
        body: data
    });
}

// 获取SDK列表
export const getSdkList = (data) => {
    return http.post({
        url: `/support/sdk/api/pageList`,
        body: data
    });
}

// 获取产品系列
export const getProductSeriesTypeList = () => {
    return http.post({
        url: `/support/seriesType/api/firstSubList`,
        body: {
            parentId: '0'
        }
    });
}

// 获取文件类型
export const getFileTypeList = () => {
    return http.get({
        url: `/dictionary/api/list`,
        query: {
            dictionaryType: "file type"
        }
    });
}

// 获取资料类型
export const getMaterialTypeList = () => {
    return http.get({
        url: `/dictionary/api/list`,
        query: {
            dictionaryType: "data type"
        }
    });
}

// 获取适用平台
export const getPlatformTypeList = () => {
    return http.get({
        url: `/dictionary/api/list`,
        query: {
            dictionaryType: "applicable platforms"
        }
    });
}