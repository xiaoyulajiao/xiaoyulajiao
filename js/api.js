/* =========================================================
   接口层：通过 axios 调用 FastAPI 后端
   后端地址在 API_CONFIG.baseURL 中配置（默认本机 8000 端口）
   ========================================================= */
(function (global) {
  'use strict';

  var XM = (global.XM = global.XM || {});

  // 接口基础配置（后端地址变化时修改这里）
  var API_CONFIG = {
    baseURL: 'http://127.0.0.1:8000/api',
    timeout: 95000 // 大模型生成耗时较长，超时略大于后端的大模型超时（90s）
  };

  // axios 实例
  var request = null;
  if (typeof axios !== 'undefined') {
    request = axios.create({
      baseURL: API_CONFIG.baseURL,
      timeout: API_CONFIG.timeout,
      headers: { 'Content-Type': 'application/json' }
    });

    // 统一响应拦截：成功直接返回数据；失败整理成中文错误信息
    request.interceptors.response.use(
      function (res) {
        return res.data;
      },
      function (err) {
        var detail = err && err.response && err.response.data && err.response.data.detail;
        var message;

        if (typeof detail === 'string' && detail) {
          message = detail;
        } else if (err && err.code === 'ECONNABORTED') {
          message = '请求超时，请稍后重试';
        } else if (err && err.request && !err.response) {
          message = '无法连接后端服务，请确认后端已启动（127.0.0.1:8000）';
        } else {
          message = '请求失败，请稍后重试';
        }
        return Promise.reject(new Error(message));
      }
    );
  }

  function ensureRequest() {
    if (!request) {
      throw new Error('axios 未加载，请检查网络后刷新页面');
    }
    return request;
  }

  /**
   * 星座分析
   * @param {Object} form 表单数据
   *   { birthDate, birthTime, birthPlace, gender, marital, occupation, focus }
   * @returns {Promise<Object>} { title, tags[], summary, sections[{ title, content }], advice }
   */
  function analyzeHoroscope(form) {
    return ensureRequest().post('/horoscope/analyze', form);
  }

  /**
   * 周公解梦
   * @param {Object} form 表单数据
   *   { content, dreamDate, gender, age, occupation, recentState, focus }
   * @returns {Promise<Object>} { title, tags[], summary, sections[{ title, content }], advice }
   */
  function analyzeDream(form) {
    return ensureRequest().post('/dream/analyze', form);
  }

  XM.api = {
    API_CONFIG: API_CONFIG,
    analyzeHoroscope: analyzeHoroscope,
    analyzeDream: analyzeDream
  };
})(window);
