/* 周公解梦页 */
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

  // 做梦时间不能晚于今天
  var dreamDateInput = document.getElementById('dreamDate');
  if (dreamDateInput) dreamDateInput.max = today;

  XM.bindFormPage({
    formId: 'dream-form',
    idleText: '立即解梦',
    busyText: '解梦中…',
    loadingText: '正在翻阅周公典籍，为你解梦…',
    emptyTitle: '解梦结果将在这里展示',
    emptyDesc: '后端接口尚未接入，接入后此处将呈现你的专属梦境解读。',
    adviceLabel: '✦ 解梦寄语',
    fields: [
      {
        name: 'content', label: '梦境内容', required: true, emptyMsg: '请先描述你的梦境内容',
        validate: function (v) { return v.length < 2 ? '梦境内容至少输入 2 个字' : ''; }
      },
      {
        name: 'dreamDate', label: '做梦时间', required: false,
        validate: function (v) { return v > today ? '做梦时间不能晚于今天' : ''; }
      },
      { name: 'gender', label: '性别', required: false },
      { name: 'age', label: '年龄', required: false },
      { name: 'occupation', label: '职业', required: false },
      { name: 'recentState', label: '近期状态', required: false },
      { name: 'focus', label: '解梦关注点', required: false }
    ],
    request: function (payload) {
      return XM.api.analyzeDream(payload);
    }
  });
})();
