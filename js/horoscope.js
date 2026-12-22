/* 星座分析测算页 */
(function () {
  'use strict';

  var XM = window.XM;

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  var today = todayStr();

  // 出生日期不能晚于今天
  var birthDateInput = document.getElementById('birthDate');
  if (birthDateInput) birthDateInput.max = today;

  XM.bindFormPage({
    formId: 'horoscope-form',
    idleText: '立即解析',
    busyText: '解析中…',
    loadingText: '正在连接星象能量，深度解析中…',
    emptyTitle: '解析结果将在这里展示',
    emptyDesc: '后端接口尚未接入，接入后此处将呈现你的专属星座分析报告。',
    adviceLabel: '✦ 星语建议',
    fields: [
      {
        name: 'birthDate', label: '出生年月日', required: true, emptyMsg: '请选择出生年月日',
        validate: function (v) { return v > today ? '出生日期不能晚于今天' : ''; }
      },
      { name: 'birthTime', label: '出生时间', required: true, emptyMsg: '请选择出生时间' },
      { name: 'birthPlace', label: '出生地点', required: true, emptyMsg: '请填写出生地点' },
      { name: 'gender', label: '性别', required: true, emptyMsg: '请选择性别' },
      { name: 'marital', label: '情感状态', required: true, emptyMsg: '请选择情感状态' },
      { name: 'occupation', label: '职业身份', required: true, emptyMsg: '请选择职业身份' },
      { name: 'focus', label: '测算关注点', required: true, emptyMsg: '请选择测算关注点' }
    ],
    request: function (payload) {
      return XM.api.analyzeHoroscope(payload);
    }
  });
})();
