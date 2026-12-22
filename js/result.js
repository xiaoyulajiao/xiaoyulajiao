/* 结果展示区：加载 / 空状态 / 错误提示 / 结果渲染 */
(function (global) {
  'use strict';

  var XM = (global.XM = global.XM || {});

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showLoading(box, text) {
    box.innerHTML =
      '<div class="res-state res-loading" role="status">' +
        '<div class="orbit" aria-hidden="true"></div>' +
        '<p class="res-loading-text">' + escapeHTML(text || '解析中…') + '</p>' +
      '</div>';
  }

  function showEmpty(box, title, desc) {
    box.innerHTML =
      '<div class="res-state res-empty">' +
        '<div class="res-icon" aria-hidden="true">✦</div>' +
        '<p class="res-title">' + escapeHTML(title) + '</p>' +
        '<p class="res-desc">' + escapeHTML(desc) + '</p>' +
      '</div>';
  }

  function showError(box, message) {
    box.innerHTML =
      '<div class="res-state res-error" role="alert">' +
        '<div class="res-icon res-icon--error" aria-hidden="true">!</div>' +
        '<p class="res-title">解析失败</p>' +
        '<p class="res-desc">' + escapeHTML(message || '网络异常，请稍后重试') + '</p>' +
      '</div>';
  }

  /**
   * 把后端返回的数据渲染为结果 HTML
   * 支持结构：{ title, tags[], summary, sections[{ title, content }], advice }
   * 字符串或其它结构做兜底展示
   */
  function renderResultHTML(data, adviceLabel) {
    if (data == null) return '';

    if (typeof data === 'string') {
      return '<div class="res-text">' + escapeHTML(data).replace(/\n/g, '<br>') + '</div>';
    }
    if (typeof data !== 'object') {
      return '<div class="res-text">' + escapeHTML(String(data)) + '</div>';
    }

    var parts = [];

    if (data.title) {
      parts.push('<h3 class="res-hero">' + escapeHTML(data.title) + '</h3>');
    }

    if (Array.isArray(data.tags) && data.tags.length) {
      parts.push(
        '<div class="res-tags">' +
          data.tags.map(function (t) {
            return '<span class="res-tag">' + escapeHTML(t) + '</span>';
          }).join('') +
        '</div>'
      );
    }

    if (data.summary) {
      parts.push('<p class="res-summary">' + escapeHTML(data.summary) + '</p>');
    }

    if (Array.isArray(data.sections) && data.sections.length) {
      parts.push(
        '<div class="res-sections">' +
          data.sections.map(function (s) {
            return (
              '<section class="res-section">' +
                (s.title ? '<h4>' + escapeHTML(s.title) + '</h4>' : '') +
                '<p>' + escapeHTML(s.content || '') + '</p>' +
              '</section>'
            );
          }).join('') +
        '</div>'
      );
    }

    if (data.advice) {
      parts.push(
        '<div class="res-advice">' +
          '<span class="res-advice-label">' + escapeHTML(adviceLabel || '✦ 建议') + '</span>' +
          '<p>' + escapeHTML(data.advice) + '</p>' +
        '</div>'
      );
    }

    // 兜底：未识别的结构按 JSON 展示，方便联调排查
    if (!parts.length) {
      parts.push('<pre class="res-raw">' + escapeHTML(JSON.stringify(data, null, 2)) + '</pre>');
    }

    return parts.join('');
  }

  XM.result = {
    escapeHTML: escapeHTML,
    showLoading: showLoading,
    showEmpty: showEmpty,
    showError: showError,
    renderResultHTML: renderResultHTML
  };
})(window);
