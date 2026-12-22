/* 表单页通用交互：校验、提交、加载态、结果展示 */
(function (global) {
  'use strict';

  var XM = (global.XM = global.XM || {});

  /**
   * 绑定表单页
   * @param {Object} cfg
   *   formId       表单 id
   *   fields       字段配置 [{ name, label, required, emptyMsg, validate }]
   *   idleText     按钮默认文字
   *   busyText     提交中按钮文字
   *   loadingText  加载提示
   *   emptyTitle   无数据占位标题
   *   emptyDesc    无数据占位说明
   *   adviceLabel  建议区标题
   *   request      (payload) => Promise<data>
   */
  function bindFormPage(cfg) {
    var form = document.getElementById(cfg.formId);
    var submitBtn = document.getElementById('submit-btn');
    var submitText = document.getElementById('submit-text');
    var resultWrap = document.getElementById('result-wrap');
    var resultBox = document.getElementById('result-box');
    var result = XM.result;

    function setFieldError(name, message) {
      var group = form.querySelector('.field-group[data-field="' + name + '"]');
      if (!group) return;
      var control = group.querySelector('.field');
      var errorEl = group.querySelector('.field-error');

      group.classList.toggle('is-error', Boolean(message));
      if (control) control.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errorEl) errorEl.textContent = message || '';
    }

    function validate() {
      var firstInvalid = null;

      cfg.fields.forEach(function (f) {
        var el = form.elements[f.name];
        var value = el ? el.value.trim() : '';
        var msg = '';

        if (f.required && !value) {
          msg = f.emptyMsg || ('请填写' + f.label);
        } else if (f.validate && value) {
          msg = f.validate(value) || '';
        }

        setFieldError(f.name, msg);
        if (msg && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid && typeof firstInvalid.focus === 'function') {
        firstInvalid.focus();
      }
      return !firstInvalid;
    }

    function setBusy(busy) {
      submitBtn.disabled = busy;
      submitBtn.classList.toggle('is-busy', busy);
      if (submitText) submitText.textContent = busy ? cfg.busyText : cfg.idleText;
    }

    function scrollToResult() {
      resultWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // 用户修改字段后，清除该字段的错误提示
    function clearErrorOnEdit(e) {
      var group = e.target.closest ? e.target.closest('.field-group') : null;
      if (group && group.classList.contains('is-error')) {
        setFieldError(group.dataset.field, '');
      }
    }
    form.addEventListener('input', clearErrorOnEdit);
    form.addEventListener('change', clearErrorOnEdit);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!validate()) return;

      var payload = {};
      cfg.fields.forEach(function (f) {
        var el = form.elements[f.name];
        payload[f.name] = el ? el.value.trim() : '';
      });

      setBusy(true);

      // 展示结果区并进入加载态
      resultWrap.hidden = false;
      resultWrap.classList.remove('is-in');
      result.showLoading(resultBox, cfg.loadingText);
      void resultWrap.offsetWidth; // 重置动画
      resultWrap.classList.add('is-in');
      scrollToResult();

      try {
        var data = await cfg.request(payload);

        if (data == null) {
          // 后端尚未接入 / 无数据：展示占位提示
          result.showEmpty(resultBox, cfg.emptyTitle, cfg.emptyDesc);
        } else {
          // 后端返回数据：渲染结果
          resultBox.innerHTML = result.renderResultHTML(data, cfg.adviceLabel);
          scrollToResult();
        }
      } catch (err) {
        console.error('[解析失败]', err);
        result.showError(resultBox, err && err.message);
      } finally {
        setBusy(false);
      }
    });
  }

  XM.bindFormPage = bindFormPage;
})(window);
