// 获取岗位列表
export const getJobList = (data) => {
  return http.post({
    url: "/hire/position/api/list",
  });
};

// 获取岗位详情
export const getJobDetail = (id) => {
  return http.post({
    url: `/hire/position/api/get/${id}`,
  });
};

// 相关字典
export const getJobDict = () => {
  return http.post({
    url: "/hire/position/api/dicList",
  });
};

// 推荐职位
export const getRecommendJob = (id) => {
  return http.post({
    url: `/hire/position/api/recommend/${id}`,
  });
};
