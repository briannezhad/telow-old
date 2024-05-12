/* eslint-disable */
!(
  /**
   * Highcharts JS v11.4.1 (2024-04-04)
   *
   * (c) 2009-2024 Torstein Honsi
   *
   * License: www.highcharts.com/license
   */ (function (t, e) {
    typeof module === 'object' && module.exports
      ? ((e.default = e), (module.exports = t && t.document ? e(t) : e))
      : typeof define === 'function' && define.amd
        ? define('highcharts/highcharts', function () {
            return e(t);
          })
        : (t.Highcharts && t.Highcharts.error(16, !0), (t.Highcharts = e(t)));
  })(typeof window !== 'undefined' ? window : this, function (t) {
    const e = {};
    function i(e, i, s, r) {
      e.hasOwnProperty(i) ||
        ((e[i] = r.apply(null, s)),
        typeof CustomEvent === 'function' &&
          t.dispatchEvent(
            new CustomEvent('HighchartsModuleLoaded', {
              detail: { path: i, module: e[i] },
            })
          ));
    }
    return (
      i(e, 'Core/Globals.js', [], function () {
        let e;
        let i;
        return (
          ((i = e || (e = {})).SVG_NS = 'http://www.w3.org/2000/svg'),
          (i.product = 'Highcharts'),
          (i.version = '11.4.1'),
          (i.win = void 0 !== t ? t : {}),
          (i.doc = i.win.document),
          (i.svg =
            i.doc &&
            i.doc.createElementNS &&
            !!i.doc.createElementNS(i.SVG_NS, 'svg').createSVGRect),
          (i.userAgent = (i.win.navigator && i.win.navigator.userAgent) || ''),
          (i.isChrome = i.userAgent.indexOf('Chrome') !== -1),
          (i.isFirefox = i.userAgent.indexOf('Firefox') !== -1),
          (i.isMS = /(edge|msie|trident)/i.test(i.userAgent) && !i.win.opera),
          (i.isSafari = !i.isChrome && i.userAgent.indexOf('Safari') !== -1),
          (i.isTouchDevice = /(Mobile|Android|Windows Phone)/.test(
            i.userAgent
          )),
          (i.isWebKit = i.userAgent.indexOf('AppleWebKit') !== -1),
          (i.deg2rad = (2 * Math.PI) / 360),
          (i.hasBidiBug =
            i.isFirefox && parseInt(i.userAgent.split('Firefox/')[1], 10) < 4),
          (i.marginNames = [
            'plotTop',
            'marginRight',
            'marginBottom',
            'plotLeft',
          ]),
          (i.noop = function () {}),
          (i.supportsPassiveEvents = (function () {
            let t = !1;
            if (!i.isMS) {
              const e = Object.defineProperty({}, 'passive', {
                get() {
                  t = !0;
                },
              });
              i.win.addEventListener &&
                i.win.removeEventListener &&
                (i.win.addEventListener('testPassive', i.noop, e),
                i.win.removeEventListener('testPassive', i.noop, e));
            }
            return t;
          })()),
          (i.charts = []),
          (i.composed = []),
          (i.dateFormats = {}),
          (i.seriesTypes = {}),
          (i.symbolSizes = {}),
          (i.chartCount = 0),
          e
        );
      }),
      i(e, 'Core/Utilities.js', [e['Core/Globals.js']], function (t) {
        let e;
        const { charts: i, doc: s, win: r } = t;
        function o(e, i, s, a) {
          const n = i ? 'Highcharts error' : 'Highcharts warning';
          e === 32 && (e = `${n}: Deprecated member`);
          const h = p(e);
          let l = h
            ? `${n} #${e}: www.highcharts.com/errors/${e}/`
            : e.toString();
          if (void 0 !== a) {
            let t = '';
            h && (l += '?'),
              k(a, function (e, i) {
                (t += `
 - ${i}: ${e}`),
                  h && (l += `${encodeURI(i)}=${encodeURI(e)}`);
              }),
              (l += t);
          }
          M(
            t,
            'displayError',
            { chart: s, code: e, message: l, params: a },
            function () {
              if (i) throw Error(l);
              r.console && o.messages.indexOf(l) === -1 && console.warn(l);
            }
          ),
            o.messages.push(l);
        }
        function a(t, e) {
          return parseInt(t, e || 10);
        }
        function n(t) {
          return typeof t === 'string';
        }
        function h(t) {
          const e = Object.prototype.toString.call(t);
          return e === '[object Array]' || e === '[object Array Iterator]';
        }
        function l(t, e) {
          return !!t && typeof t === 'object' && (!e || !h(t));
        }
        function d(t) {
          return l(t) && typeof t.nodeType === 'number';
        }
        function c(t) {
          const e = t && t.constructor;
          return !!(l(t, !0) && !d(t) && e && e.name && e.name !== 'Object');
        }
        function p(t) {
          return typeof t === 'number' && !isNaN(t) && t < 1 / 0 && t > -1 / 0;
        }
        function u(t) {
          return t != null;
        }
        function g(t, e, i) {
          let s;
          const r = n(e) && !u(i);
          const o = (e, i) => {
            u(e)
              ? t.setAttribute(i, e)
              : r
                ? (s = t.getAttribute(i)) ||
                  i !== 'class' ||
                  (s = t.getAttribute(`${i}Name`))
                : t.removeAttribute(i);
          };
          return n(e) ? o(i, e) : k(e, o), s;
        }
        function f(t) {
          return h(t) ? t : [t];
        }
        function m(t, e) {
          let i;
          for (i in (t || (t = {}), e)) t[i] = e[i];
          return t;
        }
        function x() {
          const t = arguments;
          const e = t.length;
          for (let i = 0; i < e; i++) {
            const e = t[i];
            if (e != null) return e;
          }
        }
        function y(t, e) {
          m(t.style, e);
        }
        function b(t) {
          return 10 ** Math.floor(Math.log(t) / Math.LN10);
        }
        function v(t, e) {
          return t > 1e14 ? t : parseFloat(t.toPrecision(e || 14));
        }
        ((o || (o = {})).messages = []),
          (Math.easeInOutSine = function (t) {
            return -0.5 * (Math.cos(Math.PI * t) - 1);
          });
        const S = Array.prototype.find
          ? function (t, e) {
              return t.find(e);
            }
          : function (t, e) {
              let i;
              const s = t.length;
              for (i = 0; i < s; i++) if (e(t[i], i)) return t[i];
            };
        function k(t, e, i) {
          for (const s in t)
            Object.hasOwnProperty.call(t, s) && e.call(i || t[s], t[s], s, t);
        }
        function C(t, e, i) {
          function s(e, i) {
            const s = t.removeEventListener;
            s && s.call(t, e, i, !1);
          }
          function r(i) {
            let r;
            let o;
            t.nodeName &&
              (e ? ((r = {})[e] = !0) : (r = i),
              k(r, function (t, e) {
                if (i[e]) for (o = i[e].length; o--; ) s(e, i[e][o].fn);
              }));
          }
          const o = (typeof t === 'function' && t.prototype) || t;
          if (Object.hasOwnProperty.call(o, 'hcEvents')) {
            const t = o.hcEvents;
            if (e) {
              const o = t[e] || [];
              i
                ? ((t[e] = o.filter(function (t) {
                    return i !== t.fn;
                  })),
                  s(e, i))
                : (r(t), (t[e] = []));
            } else r(t), delete o.hcEvents;
          }
        }
        function M(e, i, r, o) {
          if (
            ((r = r || {}),
            s.createEvent && (e.dispatchEvent || (e.fireEvent && e !== t)))
          ) {
            const t = s.createEvent('Events');
            t.initEvent(i, !0, !0),
              (r = m(t, r)),
              e.dispatchEvent ? e.dispatchEvent(r) : e.fireEvent(i, r);
          } else if (e.hcEvents) {
            r.target ||
              m(r, {
                preventDefault() {
                  r.defaultPrevented = !0;
                },
                target: e,
                type: i,
              });
            const t = [];
            let s = e;
            let o = !1;
            for (; s.hcEvents; )
              Object.hasOwnProperty.call(s, 'hcEvents') &&
                s.hcEvents[i] &&
                (t.length && (o = !0), t.unshift.apply(t, s.hcEvents[i])),
                (s = Object.getPrototypeOf(s));
            o && t.sort((t, e) => t.order - e.order),
              t.forEach((t) => {
                !1 === t.fn.call(e, r) && r.preventDefault();
              });
          }
          o && !r.defaultPrevented && o.call(e, r);
        }
        k(
          {
            map: 'map',
            each: 'forEach',
            grep: 'filter',
            reduce: 'reduce',
            some: 'some',
          },
          function (e, i) {
            t[i] = function (t) {
              return (
                o(32, !1, void 0, { [`Highcharts.${i}`]: `use Array.${e}` }),
                Array.prototype[e].apply(t, [].slice.call(arguments, 1))
              );
            };
          }
        );
        const w = (function () {
          const t = `${Math.random().toString(36).substring(2, 9)}-`;
          let i = 0;
          return function () {
            return `highcharts-${e ? '' : t}${i++}`;
          };
        })();
        return (
          r.jQuery &&
            (r.jQuery.fn.highcharts = function () {
              const e = [].slice.call(arguments);
              if (this[0])
                return e[0]
                  ? (new t[n(e[0]) ? e.shift() : 'Chart'](this[0], e[0], e[1]),
                    this)
                  : i[g(this[0], 'data-highcharts-chart')];
            }),
          {
            addEvent(e, i, s, r = {}) {
              const o = (typeof e === 'function' && e.prototype) || e;
              Object.hasOwnProperty.call(o, 'hcEvents') || (o.hcEvents = {});
              const a = o.hcEvents;
              t.Point &&
                e instanceof t.Point &&
                e.series &&
                e.series.chart &&
                (e.series.chart.runTrackerClick = !0);
              const n = e.addEventListener;
              n &&
                n.call(
                  e,
                  i,
                  s,
                  !!t.supportsPassiveEvents && {
                    passive:
                      void 0 === r.passive
                        ? i.indexOf('touch') !== -1
                        : r.passive,
                    capture: !1,
                  }
                ),
                a[i] || (a[i] = []);
              const h = {
                fn: s,
                order: typeof r.order === 'number' ? r.order : 1 / 0,
              };
              return (
                a[i].push(h),
                a[i].sort((t, e) => t.order - e.order),
                function () {
                  C(e, i, s);
                }
              );
            },
            arrayMax(t) {
              let e = t.length;
              let i = t[0];
              for (; e--; ) t[e] > i && (i = t[e]);
              return i;
            },
            arrayMin(t) {
              let e = t.length;
              let i = t[0];
              for (; e--; ) t[e] < i && (i = t[e]);
              return i;
            },
            attr: g,
            clamp(t, e, i) {
              return t > e ? (t < i ? t : i) : e;
            },
            clearTimeout(t) {
              u(t) && clearTimeout(t);
            },
            correctFloat: v,
            createElement(t, e, i, r, o) {
              const a = s.createElement(t);
              return (
                e && m(a, e),
                o && y(a, { padding: '0', border: 'none', margin: '0' }),
                i && y(a, i),
                r && r.appendChild(a),
                a
              );
            },
            css: y,
            defined: u,
            destroyObjectProperties(t, e, i) {
              k(t, function (s, r) {
                s !== e && s?.destroy && s.destroy(),
                  (s?.destroy || !i) && delete t[r];
              });
            },
            diffObjects(t, e, i, s) {
              const r = {};
              return (
                (function t(e, r, o, a) {
                  const n = i ? r : e;
                  k(e, function (i, d) {
                    if (!a && s && s.indexOf(d) > -1 && r[d]) {
                      (i = f(i)), (o[d] = []);
                      for (let e = 0; e < Math.max(i.length, r[d].length); e++)
                        r[d][e] &&
                          (void 0 === i[e]
                            ? (o[d][e] = r[d][e])
                            : ((o[d][e] = {}),
                              t(i[e], r[d][e], o[d][e], a + 1)));
                    } else
                      l(i, !0) && !i.nodeType
                        ? ((o[d] = h(i) ? [] : {}),
                          t(i, r[d] || {}, o[d], a + 1),
                          Object.keys(o[d]).length !== 0 ||
                            (d === 'colorAxis' && a === 0) ||
                            delete o[d])
                        : (e[d] !== r[d] || (d in e && !(d in r))) &&
                          d !== '__proto__' &&
                          d !== 'constructor' &&
                          (o[d] = n[d]);
                  });
                })(t, e, r, 0),
                r
              );
            },
            discardElement(t) {
              t && t.parentElement && t.parentElement.removeChild(t);
            },
            erase(t, e) {
              let i = t.length;
              for (; i--; )
                if (t[i] === e) {
                  t.splice(i, 1);
                  break;
                }
            },
            error: o,
            extend: m,
            extendClass(t, e) {
              const i = function () {};
              return (i.prototype = new t()), m(i.prototype, e), i;
            },
            find: S,
            fireEvent: M,
            getClosestDistance(t, e) {
              let i;
              let s;
              let r;
              let o;
              const a = !e;
              return (
                t.forEach((t) => {
                  if (t.length > 1)
                    for (o = s = t.length - 1; o > 0; o--)
                      (r = t[o] - t[o - 1]) < 0 && !a
                        ? (e?.(), (e = void 0))
                        : r && (void 0 === i || r < i) && (i = r);
                }),
                i
              );
            },
            getMagnitude: b,
            getNestedProperty(t, e) {
              const i = t.split('.');
              for (; i.length && u(e); ) {
                const t = i.shift();
                if (void 0 === t || t === '__proto__') return;
                if (t === 'this') {
                  let t;
                  return l(e) && (t = e['@this']), t ?? e;
                }
                const s = e[t];
                if (
                  !u(s) ||
                  typeof s === 'function' ||
                  typeof s.nodeType === 'number' ||
                  s === r
                )
                  return;
                e = s;
              }
              return e;
            },
            getStyle: function t(e, i, s) {
              let o;
              if (i === 'width') {
                let i = Math.min(e.offsetWidth, e.scrollWidth);
                const s =
                  e.getBoundingClientRect && e.getBoundingClientRect().width;
                return (
                  s < i && s >= i - 1 && (i = Math.floor(s)),
                  Math.max(
                    0,
                    i -
                      (t(e, 'padding-left', !0) || 0) -
                      (t(e, 'padding-right', !0) || 0)
                  )
                );
              }
              if (i === 'height')
                return Math.max(
                  0,
                  Math.min(e.offsetHeight, e.scrollHeight) -
                    (t(e, 'padding-top', !0) || 0) -
                    (t(e, 'padding-bottom', !0) || 0)
                );
              const n = r.getComputedStyle(e, void 0);
              return (
                n &&
                  ((o = n.getPropertyValue(i)),
                  x(s, i !== 'opacity') && (o = a(o))),
                o
              );
            },
            inArray(t, e, i) {
              return (
                o(32, !1, void 0, {
                  'Highcharts.inArray': 'use Array.indexOf',
                }),
                e.indexOf(t, i)
              );
            },
            insertItem(t, e) {
              let i;
              const s = t.options.index;
              const r = e.length;
              for (i = t.options.isInternal ? r : 0; i < r + 1; i++)
                if (
                  !e[i] ||
                  (p(s) && s < x(e[i].options.index, e[i]._i)) ||
                  e[i].options.isInternal
                ) {
                  e.splice(i, 0, t);
                  break;
                }
              return i;
            },
            isArray: h,
            isClass: c,
            isDOMElement: d,
            isFunction(t) {
              return typeof t === 'function';
            },
            isNumber: p,
            isObject: l,
            isString: n,
            keys(t) {
              return (
                o(32, !1, void 0, { 'Highcharts.keys': 'use Object.keys' }),
                Object.keys(t)
              );
            },
            merge() {
              let t;
              let e = arguments;
              let i = {};
              const s = function (t, e) {
                return (
                  typeof t !== 'object' && (t = {}),
                  k(e, function (i, r) {
                    r !== '__proto__' &&
                      r !== 'constructor' &&
                      (!l(i, !0) || c(i) || d(i)
                        ? (t[r] = e[r])
                        : (t[r] = s(t[r] || {}, i)));
                  }),
                  t
                );
              };
              !0 === e[0] &&
                ((i = e[1]), (e = Array.prototype.slice.call(e, 2)));
              const r = e.length;
              for (t = 0; t < r; t++) i = s(i, e[t]);
              return i;
            },
            normalizeTickInterval(t, e, i, s, r) {
              let o;
              let a = t;
              i = x(i, b(t));
              const n = t / i;
              for (
                !e &&
                  ((e = r
                    ? [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
                    : [1, 2, 2.5, 5, 10]),
                  !1 === s &&
                    (i === 1
                      ? (e = e.filter(function (t) {
                          return t % 1 == 0;
                        }))
                      : i <= 0.1 && (e = [1 / i]))),
                  o = 0;
                o < e.length &&
                ((a = e[o]),
                (!r || !(a * i >= t)) &&
                  (r || !(n <= (e[o] + (e[o + 1] || e[o])) / 2)));
                o++
              );
              return v(a * i, -Math.round(Math.log(0.001) / Math.LN10));
            },
            objectEach: k,
            offset(t) {
              const e = s.documentElement;
              const i =
                t.parentElement || t.parentNode
                  ? t.getBoundingClientRect()
                  : { top: 0, left: 0, width: 0, height: 0 };
              return {
                top:
                  i.top + (r.pageYOffset || e.scrollTop) - (e.clientTop || 0),
                left:
                  i.left +
                  (r.pageXOffset || e.scrollLeft) -
                  (e.clientLeft || 0),
                width: i.width,
                height: i.height,
              };
            },
            pad(t, e, i) {
              return (
                Array((e || 2) + 1 - String(t).replace('-', '').length).join(
                  i || '0'
                ) + t
              );
            },
            pick: x,
            pInt: a,
            pushUnique(t, e) {
              return t.indexOf(e) < 0 && !!t.push(e);
            },
            relativeLength(t, e, i) {
              return /%$/.test(t)
                ? (e * parseFloat(t)) / 100 + (i || 0)
                : parseFloat(t);
            },
            removeEvent: C,
            replaceNested(t, ...e) {
              let i;
              let s;
              do for (s of ((i = t), e)) t = t.replace(s[0], s[1]);
              while (t !== i);
              return t;
            },
            splat: f,
            stableSort(t, e) {
              let i;
              let s;
              const r = t.length;
              for (s = 0; s < r; s++) t[s].safeI = s;
              for (
                t.sort(function (t, s) {
                  return (i = e(t, s)) === 0 ? t.safeI - s.safeI : i;
                }),
                  s = 0;
                s < r;
                s++
              )
                delete t[s].safeI;
            },
            syncTimeout(t, e, i) {
              return e > 0 ? setTimeout(t, e, i) : (t.call(0, i), -1);
            },
            timeUnits: {
              millisecond: 1,
              second: 1e3,
              minute: 6e4,
              hour: 36e5,
              day: 864e5,
              week: 6048e5,
              month: 24192e5,
              year: 314496e5,
            },
            uniqueKey: w,
            useSerialIds(t) {
              return (e = x(t, e));
            },
            wrap(t, e, i) {
              const s = t[e];
              t[e] = function () {
                const t = arguments;
                const e = this;
                return i.apply(
                  this,
                  [
                    function () {
                      return s.apply(e, arguments.length ? arguments : t);
                    },
                  ].concat([].slice.call(arguments))
                );
              };
            },
          }
        );
      }),
      i(e, 'Core/Chart/ChartDefaults.js', [], function () {
        return {
          alignThresholds: !1,
          panning: { enabled: !1, type: 'x' },
          styledMode: !1,
          borderRadius: 0,
          colorCount: 10,
          allowMutatingData: !0,
          ignoreHiddenSeries: !0,
          spacing: [10, 10, 15, 10],
          resetZoomButton: { theme: {}, position: {} },
          reflow: !0,
          type: 'line',
          zooming: {
            singleTouch: !1,
            resetButton: {
              theme: { zIndex: 6 },
              position: { align: 'right', x: -10, y: 10 },
            },
          },
          width: null,
          height: null,
          borderColor: '#334eff',
          backgroundColor: '#ffffff',
          plotBorderColor: '#cccccc',
        };
      }),
      i(e, 'Core/Color/Palettes.js', [], function () {
        return {
          colors: [
            '#2caffe',
            '#544fc5',
            '#00e272',
            '#fe6a35',
            '#6b8abc',
            '#d568fb',
            '#2ee0ca',
            '#fa4b42',
            '#feb56a',
            '#91e8e1',
          ],
        };
      }),
      i(
        e,
        'Core/Time.js',
        [e['Core/Globals.js'], e['Core/Utilities.js']],
        function (t, e) {
          const { win: i } = t;
          const {
            defined: s,
            error: r,
            extend: o,
            isNumber: a,
            isObject: n,
            merge: h,
            objectEach: l,
            pad: d,
            pick: c,
            splat: p,
            timeUnits: u,
          } = e;
          const g =
            t.isSafari && i.Intl && i.Intl.DateTimeFormat.prototype.formatRange;
          const f =
            t.isSafari &&
            i.Intl &&
            !i.Intl.DateTimeFormat.prototype.formatRange;
          class m {
            constructor(t) {
              (this.options = {}),
                (this.useUTC = !1),
                (this.variableTimezone = !1),
                (this.Date = i.Date),
                (this.getTimezoneOffset = this.timezoneOffsetFunction()),
                this.update(t);
            }

            get(t, e) {
              if (this.variableTimezone || this.timezoneOffset) {
                const i = e.getTime();
                const s = i - this.getTimezoneOffset(e);
                e.setTime(s);
                const r = e[`getUTC${t}`]();
                return e.setTime(i), r;
              }
              return this.useUTC ? e[`getUTC${t}`]() : e[`get${t}`]();
            }

            set(t, e, i) {
              if (this.variableTimezone || this.timezoneOffset) {
                if (
                  t === 'Milliseconds' ||
                  t === 'Seconds' ||
                  (t === 'Minutes' && this.getTimezoneOffset(e) % 36e5 == 0)
                )
                  return e[`setUTC${t}`](i);
                const s = this.getTimezoneOffset(e);
                let r = e.getTime() - s;
                e.setTime(r), e[`setUTC${t}`](i);
                const o = this.getTimezoneOffset(e);
                return (r = e.getTime() + o), e.setTime(r);
              }
              return this.useUTC || (g && t === 'FullYear')
                ? e[`setUTC${t}`](i)
                : e[`set${t}`](i);
            }

            update(t = {}) {
              const e = c(t.useUTC, !0);
              (this.options = t = h(!0, this.options, t)),
                (this.Date = t.Date || i.Date || Date),
                (this.useUTC = e),
                (this.timezoneOffset = (e && t.timezoneOffset) || void 0),
                (this.getTimezoneOffset = this.timezoneOffsetFunction()),
                (this.variableTimezone =
                  e && !!(t.getTimezoneOffset || t.timezone));
            }

            makeTime(t, e, i, s, r, o) {
              let a;
              let n;
              let h;
              return (
                this.useUTC
                  ? ((a = this.Date.UTC.apply(0, arguments)),
                    (n = this.getTimezoneOffset(a)),
                    (a += n),
                    n !== (h = this.getTimezoneOffset(a))
                      ? (a += h - n)
                      : n - 36e5 !== this.getTimezoneOffset(a - 36e5) ||
                        f ||
                        (a -= 36e5))
                  : (a = new this.Date(
                      t,
                      e,
                      c(i, 1),
                      c(s, 0),
                      c(r, 0),
                      c(o, 0)
                    ).getTime()),
                a
              );
            }

            timezoneOffsetFunction() {
              const t = this;
              const e = this.options;
              const i = e.getTimezoneOffset;
              return this.useUTC
                ? e.timezone
                  ? (t) => {
                      try {
                        const i = `shortOffset,${e.timezone || ''}`;
                        const [s, r, o, n, h = 0] = (m.formatCache[i] =
                          m.formatCache[i] ||
                          Intl.DateTimeFormat('en', {
                            timeZone: e.timezone,
                            timeZoneName: 'shortOffset',
                          }))
                          .format(t)
                          .split(/(GMT|:)/)
                          .map(Number);
                        const l = -(36e5 * (o + h / 60));
                        if (a(l)) return l;
                      } catch (t) {
                        r(34);
                      }
                      return 0;
                    }
                  : this.useUTC && i
                    ? (t) => 6e4 * i(t.valueOf())
                    : () => 6e4 * (t.timezoneOffset || 0)
                : (t) => 6e4 * new Date(t.toString()).getTimezoneOffset();
            }

            dateFormat(e, i, r) {
              if (!s(i) || isNaN(i))
                return (
                  (t.defaultOptions.lang &&
                    t.defaultOptions.lang.invalidDate) ||
                  ''
                );
              e = c(e, '%Y-%m-%d %H:%M:%S');
              const a = this;
              const n = new this.Date(i);
              const h = this.get('Hours', n);
              const p = this.get('Day', n);
              const u = this.get('Date', n);
              const g = this.get('Month', n);
              const f = this.get('FullYear', n);
              const m = t.defaultOptions.lang;
              const x = m && m.weekdays;
              const y = m && m.shortWeekdays;
              return (
                l(
                  o(
                    {
                      a: y ? y[p] : x[p].substr(0, 3),
                      A: x[p],
                      d: d(u),
                      e: d(u, 2, ' '),
                      w: p,
                      b: m.shortMonths[g],
                      B: m.months[g],
                      m: d(g + 1),
                      o: g + 1,
                      y: f.toString().substr(2, 2),
                      Y: f,
                      H: d(h),
                      k: h,
                      I: d(h % 12 || 12),
                      l: h % 12 || 12,
                      M: d(this.get('Minutes', n)),
                      p: h < 12 ? 'AM' : 'PM',
                      P: h < 12 ? 'am' : 'pm',
                      S: d(this.get('Seconds', n)),
                      L: d(Math.floor(i % 1e3), 3),
                    },
                    t.dateFormats
                  ),
                  function (t, s) {
                    for (; e.indexOf(`%${s}`) !== -1; )
                      e = e.replace(
                        `%${s}`,
                        typeof t === 'function' ? t.call(a, i) : t
                      );
                  }
                ),
                r ? e.substr(0, 1).toUpperCase() + e.substr(1) : e
              );
            }

            resolveDTLFormat(t) {
              return n(t, !0)
                ? t
                : { main: (t = p(t))[0], from: t[1], to: t[2] };
            }

            getTimeTicks(t, e, i, r) {
              let a;
              let n;
              let h;
              let l;
              const d = this;
              const p = d.Date;
              const g = [];
              const f = {};
              const m = new p(e);
              const x = t.unitRange;
              const y = t.count || 1;
              if (((r = c(r, 1)), s(e))) {
                d.set(
                  'Milliseconds',
                  m,
                  x >= u.second
                    ? 0
                    : y * Math.floor(d.get('Milliseconds', m) / y)
                ),
                  x >= u.second &&
                    d.set(
                      'Seconds',
                      m,
                      x >= u.minute
                        ? 0
                        : y * Math.floor(d.get('Seconds', m) / y)
                    ),
                  x >= u.minute &&
                    d.set(
                      'Minutes',
                      m,
                      x >= u.hour ? 0 : y * Math.floor(d.get('Minutes', m) / y)
                    ),
                  x >= u.hour &&
                    d.set(
                      'Hours',
                      m,
                      x >= u.day ? 0 : y * Math.floor(d.get('Hours', m) / y)
                    ),
                  x >= u.day &&
                    d.set(
                      'Date',
                      m,
                      x >= u.month
                        ? 1
                        : Math.max(1, y * Math.floor(d.get('Date', m) / y))
                    ),
                  x >= u.month &&
                    (d.set(
                      'Month',
                      m,
                      x >= u.year ? 0 : y * Math.floor(d.get('Month', m) / y)
                    ),
                    (n = d.get('FullYear', m))),
                  x >= u.year && ((n -= n % y), d.set('FullYear', m, n)),
                  x === u.week &&
                    ((l = d.get('Day', m)),
                    d.set(
                      'Date',
                      m,
                      d.get('Date', m) - l + r + (l < r ? -7 : 0)
                    )),
                  (n = d.get('FullYear', m));
                const t = d.get('Month', m);
                const o = d.get('Date', m);
                const c = d.get('Hours', m);
                (e = m.getTime()),
                  (d.variableTimezone || !d.useUTC) &&
                    s(i) &&
                    (h =
                      i - e > 4 * u.month ||
                      d.getTimezoneOffset(e) !== d.getTimezoneOffset(i));
                let p = m.getTime();
                for (a = 1; p < i; )
                  g.push(p),
                    x === u.year
                      ? (p = d.makeTime(n + a * y, 0))
                      : x === u.month
                        ? (p = d.makeTime(n, t + a * y))
                        : h && (x === u.day || x === u.week)
                          ? (p = d.makeTime(
                              n,
                              t,
                              o + a * y * (x === u.day ? 1 : 7)
                            ))
                          : h && x === u.hour && y > 1
                            ? (p = d.makeTime(n, t, o, c + a * y))
                            : (p += x * y),
                    a++;
                g.push(p),
                  x <= u.hour &&
                    g.length < 1e4 &&
                    g.forEach(function (t) {
                      t % 18e5 == 0 &&
                        d.dateFormat('%H%M%S%L', t) === '000000000' &&
                        (f[t] = 'day');
                    });
              }
              return (g.info = o(t, { higherRanks: f, totalRange: x * y })), g;
            }

            getDateFormat(t, e, i, s) {
              const r = this.dateFormat('%m-%d %H:%M:%S.%L', e);
              const o = '01-01 00:00:00.000';
              const a = {
                millisecond: 15,
                second: 12,
                minute: 9,
                hour: 6,
                day: 3,
              };
              let n = 'millisecond';
              let h = n;
              for (n in u) {
                if (
                  t === u.week &&
                  +this.dateFormat('%w', e) === i &&
                  r.substr(6) === o.substr(6)
                ) {
                  n = 'week';
                  break;
                }
                if (u[n] > t) {
                  n = h;
                  break;
                }
                if (a[n] && r.substr(a[n]) !== o.substr(a[n])) break;
                n !== 'week' && (h = n);
              }
              return this.resolveDTLFormat(s[n]).main;
            }
          }
          return (m.formatCache = {}), m;
        }
      ),
      i(
        e,
        'Core/Defaults.js',
        [
          e['Core/Chart/ChartDefaults.js'],
          e['Core/Globals.js'],
          e['Core/Color/Palettes.js'],
          e['Core/Time.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r) {
          const { isTouchDevice: o, svg: a } = e;
          const { merge: n } = r;
          const h = {
            colors: i.colors,
            symbols: [
              'circle',
              'diamond',
              'square',
              'triangle',
              'triangle-down',
            ],
            lang: {
              loading: 'Loading...',
              months: [
                'January',
                'February',
                'March',
                'April',
                'May',
                'June',
                'July',
                'August',
                'September',
                'October',
                'November',
                'December',
              ],
              shortMonths: [
                'Jan',
                'Feb',
                'Mar',
                'Apr',
                'May',
                'Jun',
                'Jul',
                'Aug',
                'Sep',
                'Oct',
                'Nov',
                'Dec',
              ],
              weekdays: [
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ],
              decimalPoint: '.',
              numericSymbols: ['k', 'M', 'G', 'T', 'P', 'E'],
              resetZoom: 'Reset zoom',
              resetZoomTitle: 'Reset zoom level 1:1',
              thousandsSep: ' ',
            },
            global: {},
            time: {
              Date: void 0,
              getTimezoneOffset: void 0,
              timezone: void 0,
              timezoneOffset: 0,
              useUTC: !0,
            },
            chart: t,
            title: {
              style: { color: '#333333', fontWeight: 'bold' },
              text: 'Chart title',
              align: 'center',
              margin: 15,
              widthAdjust: -44,
            },
            subtitle: {
              style: { color: '#666666', fontSize: '0.8em' },
              text: '',
              align: 'center',
              widthAdjust: -44,
            },
            caption: {
              margin: 15,
              style: { color: '#666666', fontSize: '0.8em' },
              text: '',
              align: 'left',
              verticalAlign: 'bottom',
            },
            plotOptions: {},
            legend: {
              enabled: !0,
              align: 'center',
              alignColumns: !0,
              className: 'highcharts-no-tooltip',
              layout: 'horizontal',
              itemMarginBottom: 2,
              itemMarginTop: 2,
              labelFormatter() {
                return this.name;
              },
              borderColor: '#999999',
              borderRadius: 0,
              navigation: {
                style: { fontSize: '0.8em' },
                activeColor: '#0022ff',
                inactiveColor: '#cccccc',
              },
              itemStyle: {
                color: '#333333',
                cursor: 'pointer',
                fontSize: '0.8em',
                textDecoration: 'none',
                textOverflow: 'ellipsis',
              },
              itemHoverStyle: { color: '#000000' },
              itemHiddenStyle: {
                color: '#666666',
                textDecoration: 'line-through',
              },
              shadow: !1,
              itemCheckboxStyle: {
                position: 'absolute',
                width: '13px',
                height: '13px',
              },
              squareSymbol: !0,
              symbolPadding: 5,
              verticalAlign: 'bottom',
              x: 0,
              y: 0,
              title: { style: { fontSize: '0.8em', fontWeight: 'bold' } },
            },
            loading: {
              labelStyle: {
                fontWeight: 'bold',
                position: 'relative',
                top: '45%',
              },
              style: {
                position: 'absolute',
                backgroundColor: '#ffffff',
                opacity: 0.5,
                textAlign: 'center',
              },
            },
            tooltip: {
              enabled: !0,
              animation: a,
              borderRadius: 3,
              dateTimeLabelFormats: {
                millisecond: '%A, %e %b, %H:%M:%S.%L',
                second: '%A, %e %b, %H:%M:%S',
                minute: '%A, %e %b, %H:%M',
                hour: '%A, %e %b, %H:%M',
                day: '%A, %e %b %Y',
                week: 'Week from %A, %e %b %Y',
                month: '%B %Y',
                year: '%Y',
              },
              footerFormat: '',
              headerShape: 'callout',
              hideDelay: 500,
              padding: 8,
              shape: 'callout',
              shared: !1,
              snap: o ? 25 : 10,
              headerFormat:
                '<span style="font-size: 0.8em">{point.key}</span><br/>',
              pointFormat:
                '<span style="color:{point.color}">●</span> {series.name}: <b>{point.y}</b><br/>',
              backgroundColor: '#ffffff',
              borderWidth: void 0,
              shadow: !0,
              stickOnContact: !1,
              style: {
                color: '#333333',
                cursor: 'default',
                fontSize: '0.8em',
              },
              useHTML: !1,
            },
            credits: {
              enabled: !0,
              href: 'https://www.highcharts.com?credits',
              position: {
                align: 'right',
                x: -10,
                verticalAlign: 'bottom',
                y: -5,
              },
              style: {
                cursor: 'pointer',
                color: '#999999',
                fontSize: '0.6em',
              },
              text: 'Highcharts.com',
            },
          };
          h.chart.styledMode = !1;
          const l = new s(h.time);
          return {
            defaultOptions: h,
            defaultTime: l,
            getOptions() {
              return h;
            },
            setOptions(t) {
              return (
                n(!0, h, t),
                (t.time || t.global) &&
                  (e.time
                    ? e.time.update(n(h.global, h.time, t.global, t.time))
                    : (e.time = l)),
                h
              );
            },
          };
        }
      ),
      i(
        e,
        'Core/Color/Color.js',
        [e['Core/Globals.js'], e['Core/Utilities.js']],
        function (t, e) {
          const { isNumber: i, merge: s, pInt: r } = e;
          class o {
            static parse(t) {
              return t ? new o(t) : o.None;
            }

            constructor(e) {
              let i;
              let s;
              let r;
              let a;
              (this.rgba = [NaN, NaN, NaN, NaN]), (this.input = e);
              const n = t.Color;
              if (n && n !== o) return new n(e);
              if (typeof e === 'object' && void 0 !== e.stops)
                this.stops = e.stops.map((t) => new o(t[1]));
              else if (typeof e === 'string') {
                if (
                  ((this.input = e = o.names[e.toLowerCase()] || e),
                  e.charAt(0) === '#')
                ) {
                  const t = e.length;
                  const i = parseInt(e.substr(1), 16);
                  t === 7
                    ? (s = [(16711680 & i) >> 16, (65280 & i) >> 8, 255 & i, 1])
                    : t === 4 &&
                      (s = [
                        ((3840 & i) >> 4) | ((3840 & i) >> 8),
                        ((240 & i) >> 4) | (240 & i),
                        ((15 & i) << 4) | (15 & i),
                        1,
                      ]);
                }
                if (!s)
                  for (r = o.parsers.length; r-- && !s; )
                    (i = (a = o.parsers[r]).regex.exec(e)) && (s = a.parse(i));
              }
              s && (this.rgba = s);
            }

            get(t) {
              const e = this.input;
              const r = this.rgba;
              if (typeof e === 'object' && void 0 !== this.stops) {
                const i = s(e);
                return (
                  (i.stops = [].slice.call(i.stops)),
                  this.stops.forEach((e, s) => {
                    i.stops[s] = [i.stops[s][0], e.get(t)];
                  }),
                  i
                );
              }
              return r && i(r[0])
                ? t !== 'rgb' && (t || r[3] !== 1)
                  ? t === 'a'
                    ? `${r[3]}`
                    : `rgba(${r.join(',')})`
                  : `rgb(${r[0]},${r[1]},${r[2]})`
                : e;
            }

            brighten(t) {
              const e = this.rgba;
              if (this.stops)
                this.stops.forEach(function (e) {
                  e.brighten(t);
                });
              else if (i(t) && t !== 0)
                for (let i = 0; i < 3; i++)
                  (e[i] += r(255 * t)),
                    e[i] < 0 && (e[i] = 0),
                    e[i] > 255 && (e[i] = 255);
              return this;
            }

            setOpacity(t) {
              return (this.rgba[3] = t), this;
            }

            tweenTo(t, e) {
              const s = this.rgba;
              const r = t.rgba;
              if (!i(s[0]) || !i(r[0])) return t.input || 'none';
              const o = r[3] !== 1 || s[3] !== 1;
              return `${
                (o ? 'rgba(' : 'rgb(') +
                Math.round(r[0] + (s[0] - r[0]) * (1 - e))
              },${Math.round(r[1] + (s[1] - r[1]) * (1 - e))},${Math.round(
                r[2] + (s[2] - r[2]) * (1 - e)
              )}${o ? `,${r[3] + (s[3] - r[3]) * (1 - e)}` : ''})`;
            }
          }
          return (
            (o.names = { white: '#ffffff', black: '#000000' }),
            (o.parsers = [
              {
                regex:
                  /rgba\(\s*([0-9]{1,3})\s*,\s*([0-9]{1,3})\s*,\s*([0-9]{1,3})\s*,\s*([0-9]?(?:\.[0-9]+)?)\s*\)/,
                parse(t) {
                  return [r(t[1]), r(t[2]), r(t[3]), parseFloat(t[4], 10)];
                },
              },
              {
                regex:
                  /rgb\(\s*([0-9]{1,3})\s*,\s*([0-9]{1,3})\s*,\s*([0-9]{1,3})\s*\)/,
                parse(t) {
                  return [r(t[1]), r(t[2]), r(t[3]), 1];
                },
              },
            ]),
            (o.None = new o('')),
            o
          );
        }
      ),
      i(
        e,
        'Core/Animation/Fx.js',
        [
          e['Core/Color/Color.js'],
          e['Core/Globals.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { parse: s } = t;
          const { win: r } = e;
          const { isNumber: o, objectEach: a } = i;
          class n {
            constructor(t, e, i) {
              (this.pos = NaN),
                (this.options = e),
                (this.elem = t),
                (this.prop = i);
            }

            dSetter() {
              const t = this.paths;
              const e = t && t[0];
              const i = t && t[1];
              const s = this.now || 0;
              let r = [];
              if (s !== 1 && e && i) {
                if (e.length === i.length && s < 1)
                  for (let t = 0; t < i.length; t++) {
                    const a = e[t];
                    const n = i[t];
                    const h = [];
                    for (let t = 0; t < n.length; t++) {
                      const e = a[t];
                      const i = n[t];
                      o(e) && o(i) && !(n[0] === 'A' && (t === 4 || t === 5))
                        ? (h[t] = e + s * (i - e))
                        : (h[t] = i);
                    }
                    r.push(h);
                  }
                else r = i;
              } else r = this.toD || [];
              this.elem.attr('d', r, void 0, !0);
            }

            update() {
              const t = this.elem;
              const e = this.prop;
              const i = this.now;
              const s = this.options.step;
              this[`${e}Setter`]
                ? this[`${e}Setter`]()
                : t.attr
                  ? t.element && t.attr(e, i, null, !0)
                  : (t.style[e] = i + this.unit),
                s && s.call(t, i, this);
            }

            run(t, e, i) {
              const s = this;
              const o = s.options;
              const a = function (t) {
                return !a.stopped && s.step(t);
              };
              const h =
                r.requestAnimationFrame ||
                function (t) {
                  setTimeout(t, 13);
                };
              const l = function () {
                for (let t = 0; t < n.timers.length; t++)
                  n.timers[t]() || n.timers.splice(t--, 1);
                n.timers.length && h(l);
              };
              t !== e || this.elem[`forceAnimate:${this.prop}`]
                ? ((this.startTime = +new Date()),
                  (this.start = t),
                  (this.end = e),
                  (this.unit = i),
                  (this.now = this.start),
                  (this.pos = 0),
                  (a.elem = this.elem),
                  (a.prop = this.prop),
                  a() && n.timers.push(a) === 1 && h(l))
                : (delete o.curAnim[this.prop],
                  o.complete &&
                    Object.keys(o.curAnim).length === 0 &&
                    o.complete.call(this.elem));
            }

            step(t) {
              let e;
              let i;
              const s = +new Date();
              const r = this.options;
              const o = this.elem;
              const n = r.complete;
              const h = r.duration;
              const l = r.curAnim;
              return (
                o.attr && !o.element
                  ? (e = !1)
                  : t || s >= h + this.startTime
                    ? ((this.now = this.end),
                      (this.pos = 1),
                      this.update(),
                      (l[this.prop] = !0),
                      (i = !0),
                      a(l, function (t) {
                        !0 !== t && (i = !1);
                      }),
                      i && n && n.call(o),
                      (e = !1))
                    : ((this.pos = r.easing((s - this.startTime) / h)),
                      (this.now =
                        this.start + (this.end - this.start) * this.pos),
                      this.update(),
                      (e = !0)),
                e
              );
            }

            initPath(t, e, i) {
              const s = t.startX;
              const r = t.endX;
              const a = i.slice();
              const n = t.isArea;
              const h = n ? 2 : 1;
              let l;
              let d;
              let c;
              let p;
              let u = e && e.slice();
              if (!u) return [a, a];
              function g(t, e) {
                for (; t.length < d; ) {
                  const i = t[0];
                  const s = e[d - t.length];
                  if (
                    (s &&
                      i[0] === 'M' &&
                      (s[0] === 'C'
                        ? (t[0] = ['C', i[1], i[2], i[1], i[2], i[1], i[2]])
                        : (t[0] = ['L', i[1], i[2]])),
                    t.unshift(i),
                    n)
                  ) {
                    const e = t.pop();
                    t.push(t[t.length - 1], e);
                  }
                }
              }
              function f(t) {
                for (; t.length < d; ) {
                  const e = t[Math.floor(t.length / h) - 1].slice();
                  if ((e[0] === 'C' && ((e[1] = e[5]), (e[2] = e[6])), n)) {
                    const i = t[Math.floor(t.length / h)].slice();
                    t.splice(t.length / 2, 0, e, i);
                  } else t.push(e);
                }
              }
              if (s && r && r.length) {
                for (c = 0; c < s.length; c++) {
                  if (s[c] === r[0]) {
                    l = c;
                    break;
                  }
                  if (s[0] === r[r.length - s.length + c]) {
                    (l = c), (p = !0);
                    break;
                  }
                  if (s[s.length - 1] === r[r.length - s.length + c]) {
                    l = s.length - c;
                    break;
                  }
                }
                void 0 === l && (u = []);
              }
              return (
                u.length &&
                  o(l) &&
                  ((d = a.length + l * h),
                  p ? (g(u, a), f(a)) : (g(a, u), f(u))),
                [u, a]
              );
            }

            fillSetter() {
              n.prototype.strokeSetter.apply(this, arguments);
            }

            strokeSetter() {
              this.elem.attr(
                this.prop,
                s(this.start).tweenTo(s(this.end), this.pos),
                void 0,
                !0
              );
            }
          }
          return (n.timers = []), n;
        }
      ),
      i(
        e,
        'Core/Animation/AnimationUtilities.js',
        [e['Core/Animation/Fx.js'], e['Core/Utilities.js']],
        function (t, e) {
          const {
            defined: i,
            getStyle: s,
            isArray: r,
            isNumber: o,
            isObject: a,
            merge: n,
            objectEach: h,
            pick: l,
          } = e;
          function d(t) {
            return a(t)
              ? n({ duration: 500, defer: 0 }, t)
              : { duration: t ? 500 : 0, defer: 0 };
          }
          function c(e, i) {
            let s = t.timers.length;
            for (; s--; )
              t.timers[s].elem !== e ||
                (i && i !== t.timers[s].prop) ||
                (t.timers[s].stopped = !0);
          }
          return {
            animate(e, i, l) {
              let d;
              let p = '';
              let u;
              let g;
              let f;
              a(l) ||
                ((f = arguments),
                (l = { duration: f[2], easing: f[3], complete: f[4] })),
                o(l.duration) || (l.duration = 400),
                (l.easing =
                  typeof l.easing === 'function'
                    ? l.easing
                    : Math[l.easing] || Math.easeInOutSine),
                (l.curAnim = n(i)),
                h(i, function (o, a) {
                  c(e, a),
                    (g = new t(e, l, a)),
                    (u = void 0),
                    a === 'd' && r(i.d)
                      ? ((g.paths = g.initPath(e, e.pathArray, i.d)),
                        (g.toD = i.d),
                        (d = 0),
                        (u = 1))
                      : e.attr
                        ? (d = e.attr(a))
                        : ((d = parseFloat(s(e, a)) || 0),
                          a !== 'opacity' && (p = 'px')),
                    u || (u = o),
                    typeof u === 'string' &&
                      u.match('px') &&
                      (u = u.replace(/px/g, '')),
                    g.run(d, u, p);
                });
            },
            animObject: d,
            getDeferredAnimation(t, e, s) {
              const r = d(e);
              const o = s ? [s] : t.series;
              let n = 0;
              let h = 0;
              return (
                o.forEach((t) => {
                  const s = d(t.options.animation);
                  (n =
                    a(e) && i(e.defer)
                      ? r.defer
                      : Math.max(n, s.duration + s.defer)),
                    (h = Math.min(r.duration, s.duration));
                }),
                t.renderer.forExport && (n = 0),
                { defer: Math.max(0, n - h), duration: Math.min(n, h) }
              );
            },
            setAnimation(t, e) {
              e.renderer.globalAnimation = l(t, e.options.chart.animation, !0);
            },
            stop: c,
          };
        }
      ),
      i(
        e,
        'Core/Renderer/HTML/AST.js',
        [e['Core/Globals.js'], e['Core/Utilities.js']],
        function (t, e) {
          const { SVG_NS: i, win: s } = t;
          const {
            attr: r,
            createElement: o,
            css: a,
            error: n,
            isFunction: h,
            isString: l,
            objectEach: d,
            splat: c,
          } = e;
          const { trustedTypes: p } = s;
          const u =
            p &&
            h(p.createPolicy) &&
            p.createPolicy('highcharts', { createHTML: (t) => t });
          const g = u ? u.createHTML('') : '';
          const f = (function () {
            try {
              return !!new DOMParser().parseFromString(g, 'text/html');
            } catch (t) {
              return !1;
            }
          })();
          class m {
            static filterUserAttributes(t) {
              return (
                d(t, (e, i) => {
                  let s = !0;
                  m.allowedAttributes.indexOf(i) === -1 && (s = !1),
                    ['background', 'dynsrc', 'href', 'lowsrc', 'src'].indexOf(
                      i
                    ) !== -1 &&
                      (s =
                        l(e) &&
                        m.allowedReferences.some((t) => e.indexOf(t) === 0)),
                    s ||
                      (n(33, !1, void 0, {
                        'Invalid attribute in config': `${i}`,
                      }),
                      delete t[i]),
                    l(e) && t[i] && (t[i] = e.replace(/</g, '&lt;'));
                }),
                t
              );
            }

            static parseStyle(t) {
              return t.split(';').reduce((t, e) => {
                const i = e.split(':').map((t) => t.trim());
                const s = i.shift();
                return (
                  s &&
                    i.length &&
                    (t[s.replace(/-([a-z])/g, (t) => t[1].toUpperCase())] =
                      i.join(':')),
                  t
                );
              }, {});
            }

            static setElementHTML(t, e) {
              (t.innerHTML = m.emptyHTML), e && new m(e).addToDOM(t);
            }

            constructor(t) {
              this.nodes = typeof t === 'string' ? this.parseMarkup(t) : t;
            }

            addToDOM(e) {
              return (function e(s, o) {
                let h;
                return (
                  c(s).forEach(function (s) {
                    let l;
                    const c = s.tagName;
                    const p = s.textContent
                      ? t.doc.createTextNode(s.textContent)
                      : void 0;
                    const u = m.bypassHTMLFiltering;
                    if (c) {
                      if (c === '#text') l = p;
                      else if (m.allowedTags.indexOf(c) !== -1 || u) {
                        const n = c === 'svg' ? i : o.namespaceURI || i;
                        const h = t.doc.createElementNS(n, c);
                        const g = s.attributes || {};
                        d(s, function (t, e) {
                          e !== 'tagName' &&
                            e !== 'attributes' &&
                            e !== 'children' &&
                            e !== 'style' &&
                            e !== 'textContent' &&
                            (g[e] = t);
                        }),
                          r(h, u ? g : m.filterUserAttributes(g)),
                          s.style && a(h, s.style),
                          p && h.appendChild(p),
                          e(s.children || [], h),
                          (l = h);
                      } else
                        n(33, !1, void 0, { 'Invalid tagName in config': c });
                    }
                    l && o.appendChild(l), (h = l);
                  }),
                  h
                );
              })(this.nodes, e);
            }

            parseMarkup(t) {
              let e;
              const i = [];
              if (
                ((t = t.trim().replace(/ style=(["'])/g, ' data-style=$1')), f)
              )
                e = new DOMParser().parseFromString(
                  u ? u.createHTML(t) : t,
                  'text/html'
                );
              else {
                const i = o('div');
                (i.innerHTML = t), (e = { body: i });
              }
              const s = (t, e) => {
                const i = t.nodeName.toLowerCase();
                const r = { tagName: i };
                i === '#text' && (r.textContent = t.textContent || '');
                const o = t.attributes;
                if (o) {
                  const t = {};
                  [].forEach.call(o, (e) => {
                    e.name === 'data-style'
                      ? (r.style = m.parseStyle(e.value))
                      : (t[e.name] = e.value);
                  }),
                    (r.attributes = t);
                }
                if (t.childNodes.length) {
                  const e = [];
                  [].forEach.call(t.childNodes, (t) => {
                    s(t, e);
                  }),
                    e.length && (r.children = e);
                }
                e.push(r);
              };
              return [].forEach.call(e.body.childNodes, (t) => s(t, i)), i;
            }
          }
          return (
            (m.allowedAttributes = [
              'alt',
              'aria-controls',
              'aria-describedby',
              'aria-expanded',
              'aria-haspopup',
              'aria-hidden',
              'aria-label',
              'aria-labelledby',
              'aria-live',
              'aria-pressed',
              'aria-readonly',
              'aria-roledescription',
              'aria-selected',
              'class',
              'clip-path',
              'color',
              'colspan',
              'cx',
              'cy',
              'd',
              'dx',
              'dy',
              'disabled',
              'fill',
              'filterUnits',
              'flood-color',
              'flood-opacity',
              'height',
              'href',
              'id',
              'in',
              'markerHeight',
              'markerWidth',
              'offset',
              'opacity',
              'orient',
              'padding',
              'paddingLeft',
              'paddingRight',
              'patternUnits',
              'r',
              'refX',
              'refY',
              'role',
              'scope',
              'slope',
              'src',
              'startOffset',
              'stdDeviation',
              'stroke',
              'stroke-linecap',
              'stroke-width',
              'style',
              'tableValues',
              'result',
              'rowspan',
              'summary',
              'target',
              'tabindex',
              'text-align',
              'text-anchor',
              'textAnchor',
              'textLength',
              'title',
              'type',
              'valign',
              'width',
              'x',
              'x1',
              'x2',
              'xlink:href',
              'y',
              'y1',
              'y2',
              'zIndex',
            ]),
            (m.allowedReferences = [
              'https://',
              'http://',
              'mailto:',
              '/',
              '../',
              './',
              '#',
            ]),
            (m.allowedTags = [
              'a',
              'abbr',
              'b',
              'br',
              'button',
              'caption',
              'circle',
              'clipPath',
              'code',
              'dd',
              'defs',
              'div',
              'dl',
              'dt',
              'em',
              'feComponentTransfer',
              'feDropShadow',
              'feFuncA',
              'feFuncB',
              'feFuncG',
              'feFuncR',
              'feGaussianBlur',
              'feOffset',
              'feMerge',
              'feMergeNode',
              'filter',
              'h1',
              'h2',
              'h3',
              'h4',
              'h5',
              'h6',
              'hr',
              'i',
              'img',
              'li',
              'linearGradient',
              'marker',
              'ol',
              'p',
              'path',
              'pattern',
              'pre',
              'rect',
              'small',
              'span',
              'stop',
              'strong',
              'style',
              'sub',
              'sup',
              'svg',
              'table',
              'text',
              'textPath',
              'thead',
              'title',
              'tbody',
              'tspan',
              'td',
              'th',
              'tr',
              'u',
              'ul',
              '#text',
            ]),
            (m.emptyHTML = g),
            (m.bypassHTMLFiltering = !1),
            m
          );
        }
      ),
      i(
        e,
        'Core/Templating.js',
        [e['Core/Defaults.js'], e['Core/Utilities.js']],
        function (t, e) {
          const { defaultOptions: i, defaultTime: s } = t;
          const {
            extend: r,
            getNestedProperty: o,
            isArray: a,
            isNumber: n,
            isObject: h,
            pick: l,
            pInt: d,
          } = e;
          const c = {
            add: (t, e) => t + e,
            divide: (t, e) => (e !== 0 ? t / e : ''),
            eq: (t, e) => t == e,
            each(t) {
              const e = arguments[arguments.length - 1];
              return (
                !!a(t) &&
                t
                  .map((i, s) =>
                    p(
                      e.body,
                      r(h(i) ? i : { '@this': i }, {
                        '@index': s,
                        '@first': s === 0,
                        '@last': s === t.length - 1,
                      })
                    )
                  )
                  .join('')
              );
            },
            ge: (t, e) => t >= e,
            gt: (t, e) => t > e,
            if: (t) => !!t,
            le: (t, e) => t <= e,
            lt: (t, e) => t < e,
            multiply: (t, e) => t * e,
            ne: (t, e) => t != e,
            subtract: (t, e) => t - e,
            unless: (t) => !t,
          };
          function p(t = '', e, r) {
            const a = /\{([a-zA-Z0-9\:\.\,;\-\/<>%_@"'= #\(\)]+)\}/g;
            const n = /\(([a-zA-Z0-9\:\.\,;\-\/<>%_@"'= ]+)\)/g;
            const h = [];
            const d = /f$/;
            const g = /\.([0-9])/;
            const f = i.lang;
            const m = (r && r.time) || s;
            const x = (r && r.numberFormatter) || u;
            const y = (t = '') => {
              let i;
              return (
                t === 'true' ||
                (t !== 'false' &&
                  ((i = Number(t)).toString() === t ? i : o(t, e)))
              );
            };
            let b;
            let v;
            let S = 0;
            let k;
            for (; (b = a.exec(t)) !== null; ) {
              const i = n.exec(b[1]);
              i && ((b = i), (k = !0)),
                (v && v.isBlock) ||
                  (v = {
                    ctx: e,
                    expression: b[1],
                    find: b[0],
                    isBlock: b[1].charAt(0) === '#',
                    start: b.index,
                    startInner: b.index + b[0].length,
                    length: b[0].length,
                  });
              const s = b[1].split(' ')[0].replace('#', '');
              c[s] && (v.isBlock && s === v.fn && S++, v.fn || (v.fn = s));
              const r = b[1] === 'else';
              if (v.isBlock && v.fn && (b[1] === `/${v.fn}` || r)) {
                if (S) !r && S--;
                else {
                  const e = v.startInner;
                  const i = t.substr(e, b.index - e);
                  void 0 === v.body
                    ? ((v.body = i), (v.startInner = b.index + b[0].length))
                    : (v.elseBody = i),
                    (v.find += i + b[0]),
                    r || (h.push(v), (v = void 0));
                }
              } else v.isBlock || h.push(v);
              if (i && !v?.isBlock) break;
            }
            return (
              h.forEach((i) => {
                let s;
                let r;
                const { body: o, elseBody: a, expression: n, fn: h } = i;
                if (h) {
                  const t = [i];
                  const l = n.split(' ');
                  for (r = c[h].length; r--; ) t.unshift(y(l[r + 1]));
                  (s = c[h].apply(e, t)),
                    i.isBlock &&
                      typeof s === 'boolean' &&
                      (s = p(s ? o : a, e));
                } else {
                  const t = n.split(':');
                  if (
                    ((s = y(t.shift() || '')),
                    t.length && typeof s === 'number')
                  ) {
                    const e = t.join(':');
                    if (d.test(e)) {
                      const t = parseInt((e.match(g) || ['', '-1'])[1], 10);
                      s !== null &&
                        (s = x(
                          s,
                          t,
                          f.decimalPoint,
                          e.indexOf(',') > -1 ? f.thousandsSep : ''
                        ));
                    } else s = m.dateFormat(e, s);
                  }
                }
                t = t.replace(i.find, l(s, ''));
              }),
              k ? p(t, e, r) : t
            );
          }
          function u(t, e, s, r) {
            let o;
            let a;
            (t = +t || 0), (e = +e);
            const h = i.lang;
            const c = (t.toString().split('.')[1] || '').split('e')[0].length;
            const p = t.toString().split('e');
            const u = e;
            e === -1
              ? (e = Math.min(c, 20))
              : n(e)
                ? e &&
                  p[1] &&
                  p[1] < 0 &&
                  ((a = e + +p[1]) >= 0
                    ? ((p[0] = (+p[0]).toExponential(a).split('e')[0]), (e = a))
                    : ((p[0] = p[0].split('.')[0] || 0),
                      (t = e < 20 ? (p[0] * 10 ** p[1]).toFixed(e) : 0),
                      (p[1] = 0)))
                : (e = 2);
            const g = (
              Math.abs(p[1] ? p[0] : t) +
              10 ** (-Math.max(e, c) - 1)
            ).toFixed(e);
            const f = String(d(g));
            const m = f.length > 3 ? f.length % 3 : 0;
            return (
              (s = l(s, h.decimalPoint)),
              (r = l(r, h.thousandsSep)),
              (o = (t < 0 ? '-' : '') + (m ? f.substr(0, m) + r : '')),
              +p[1] < 0 && !u
                ? (o = '0')
                : (o += f.substr(m).replace(/(\d{3})(?=\d)/g, `$1${r}`)),
              e && (o += s + g.slice(-e)),
              p[1] && +o != 0 && (o += `e${p[1]}`),
              o
            );
          }
          return {
            dateFormat(t, e, i) {
              return s.dateFormat(t, e, i);
            },
            format: p,
            helpers: c,
            numberFormat: u,
          };
        }
      ),
      i(
        e,
        'Core/Renderer/RendererRegistry.js',
        [e['Core/Globals.js']],
        function (t) {
          let e;
          let i;
          let s;
          return (
            ((i = e || (e = {})).rendererTypes = {}),
            (i.getRendererType = function (t = s) {
              return i.rendererTypes[t] || i.rendererTypes[s];
            }),
            (i.registerRendererType = function (e, r, o) {
              (i.rendererTypes[e] = r),
                (!s || o) && ((s = e), (t.Renderer = r));
            }),
            e
          );
        }
      ),
      i(
        e,
        'Core/Renderer/RendererUtilities.js',
        [e['Core/Utilities.js']],
        function (t) {
          let e;
          const { clamp: i, pick: s, pushUnique: r, stableSort: o } = t;
          return (
            ((e || (e = {})).distribute = function t(e, a, n) {
              const h = e;
              const l = h.reducedLen || a;
              const d = (t, e) => t.target - e.target;
              const c = [];
              const p = e.length;
              const u = [];
              const g = c.push;
              let f;
              let m;
              let x;
              let y = !0;
              let b;
              let v;
              let S = 0;
              let k;
              for (f = p; f--; ) S += e[f].size;
              if (S > l) {
                for (
                  o(e, (t, e) => (e.rank || 0) - (t.rank || 0)),
                    x = (k = e[0].rank === e[e.length - 1].rank) ? p / 2 : -1,
                    m = k ? x : p - 1;
                  x && S > l;

                )
                  (b = e[(f = Math.floor(m))]),
                    r(u, f) && (S -= b.size),
                    (m += x),
                    k && m >= e.length && ((x /= 2), (m = x));
                u.sort((t, e) => e - t).forEach((t) =>
                  g.apply(c, e.splice(t, 1))
                );
              }
              for (
                o(e, d),
                  e = e.map((t) => ({
                    size: t.size,
                    targets: [t.target],
                    align: s(t.align, 0.5),
                  }));
                y;

              ) {
                for (f = e.length; f--; )
                  (b = e[f]),
                    (v =
                      (Math.min.apply(0, b.targets) +
                        Math.max.apply(0, b.targets)) /
                      2),
                    (b.pos = i(v - b.size * b.align, 0, a - b.size));
                for (f = e.length, y = !1; f--; )
                  f > 0 &&
                    e[f - 1].pos + e[f - 1].size > e[f].pos &&
                    ((e[f - 1].size += e[f].size),
                    (e[f - 1].targets = e[f - 1].targets.concat(e[f].targets)),
                    (e[f - 1].align = 0.5),
                    e[f - 1].pos + e[f - 1].size > a &&
                      (e[f - 1].pos = a - e[f - 1].size),
                    e.splice(f, 1),
                    (y = !0));
              }
              return (
                g.apply(h, c),
                (f = 0),
                e.some((e) => {
                  let i = 0;
                  return (e.targets || []).some(() =>
                    ((h[f].pos = e.pos + i),
                    void 0 !== n && Math.abs(h[f].pos - h[f].target) > n)
                      ? (h.slice(0, f + 1).forEach((t) => delete t.pos),
                        (h.reducedLen = (h.reducedLen || a) - 0.1 * a),
                        h.reducedLen > 0.1 * a && t(h, a, n),
                        !0)
                      : ((i += h[f].size), f++, !1)
                  );
                }),
                o(h, d),
                h
              );
            }),
            e
          );
        }
      ),
      i(
        e,
        'Core/Renderer/SVG/SVGElement.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Color/Color.js'],
          e['Core/Globals.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s) {
          const { animate: r, animObject: o, stop: a } = t;
          const { deg2rad: n, doc: h, svg: l, SVG_NS: d, win: c } = i;
          const {
            addEvent: p,
            attr: u,
            createElement: g,
            css: f,
            defined: m,
            erase: x,
            extend: y,
            fireEvent: b,
            isArray: v,
            isFunction: S,
            isObject: k,
            isString: C,
            merge: M,
            objectEach: w,
            pick: T,
            pInt: A,
            replaceNested: P,
            syncTimeout: L,
            uniqueKey: O,
          } = s;
          class D {
            _defaultGetter(t) {
              let e = T(
                this[`${t}Value`],
                this[t],
                this.element ? this.element.getAttribute(t) : null,
                0
              );
              return /^[\-0-9\.]+$/.test(e) && (e = parseFloat(e)), e;
            }

            _defaultSetter(t, e, i) {
              i.setAttribute(e, t);
            }

            add(t) {
              let e;
              const i = this.renderer;
              const s = this.element;
              return (
                t && (this.parentGroup = t),
                void 0 !== this.textStr &&
                  this.element.nodeName === 'text' &&
                  i.buildText(this),
                (this.added = !0),
                (!t || t.handleZ || this.zIndex) && (e = this.zIndexSetter()),
                e || (t ? t.element : i.box).appendChild(s),
                this.onAdd && this.onAdd(),
                this
              );
            }

            addClass(t, e) {
              const i = e ? '' : this.attr('class') || '';
              return (
                (t = (t || '')
                  .split(/ /g)
                  .reduce(
                    function (t, e) {
                      return i.indexOf(e) === -1 && t.push(e), t;
                    },
                    i ? [i] : []
                  )
                  .join(' ')) !== i && this.attr('class', t),
                this
              );
            }

            afterSetters() {
              this.doTransform &&
                (this.updateTransform(), (this.doTransform = !1));
            }

            align(t, e, i, s = !0) {
              let r;
              let o;
              let a;
              let n;
              let h;
              const l = {};
              const d = this.renderer;
              const c = d.alignedObjects;
              t
                ? ((this.alignOptions = t),
                  (this.alignByTranslate = e),
                  (!i || C(i)) &&
                    ((this.alignTo = a = i || 'renderer'),
                    x(c, this),
                    c.push(this),
                    (i = void 0)))
                : ((t = this.alignOptions),
                  (e = this.alignByTranslate),
                  (a = this.alignTo)),
                (i = T(i, d[a], d));
              const p = t.align;
              const u = t.verticalAlign;
              return (
                (r = (i.x || 0) + (t.x || 0)),
                (o = (i.y || 0) + (t.y || 0)),
                p === 'right' ? (n = 1) : p === 'center' && (n = 2),
                n && (r += (i.width - (t.width || 0)) / n),
                (l[e ? 'translateX' : 'x'] = Math.round(r)),
                u === 'bottom' ? (h = 1) : u === 'middle' && (h = 2),
                h && (o += (i.height - (t.height || 0)) / h),
                (l[e ? 'translateY' : 'y'] = Math.round(o)),
                s &&
                  (this[this.placed ? 'animate' : 'attr'](l),
                  (this.placed = !0)),
                (this.alignAttr = l),
                this
              );
            }

            alignSetter(t) {
              const e = { left: 'start', center: 'middle', right: 'end' };
              e[t] &&
                ((this.alignValue = t),
                this.element.setAttribute('text-anchor', e[t]));
            }

            animate(t, e, i) {
              const s = o(T(e, this.renderer.globalAnimation, !0));
              const a = s.defer;
              return (
                h.hidden && (s.duration = 0),
                s.duration !== 0
                  ? (i && (s.complete = i),
                    L(() => {
                      this.element && r(this, t, s);
                    }, a))
                  : (this.attr(t, void 0, i || s.complete),
                    w(
                      t,
                      function (t, e) {
                        s.step &&
                          s.step.call(this, t, { prop: e, pos: 1, elem: this });
                      },
                      this
                    )),
                this
              );
            }

            applyTextOutline(t) {
              const e = this.element;
              t.indexOf('contrast') !== -1 &&
                (t = t.replace(
                  /contrast/g,
                  this.renderer.getContrast(e.style.fill)
                ));
              const s = t.split(' ');
              const r = s[s.length - 1];
              let o = s[0];
              if (o && o !== 'none' && i.svg) {
                (this.fakeTS = !0),
                  (o = o.replace(/(^[\d\.]+)(.*?)$/g, function (t, e, i) {
                    return 2 * Number(e) + i;
                  })),
                  this.removeTextOutline();
                const t = h.createElementNS(d, 'tspan');
                u(t, {
                  class: 'highcharts-text-outline',
                  fill: r,
                  stroke: r,
                  'stroke-width': o,
                  'stroke-linejoin': 'round',
                });
                const i = e.querySelector('textPath') || e;
                [].forEach.call(i.childNodes, (e) => {
                  const i = e.cloneNode(!0);
                  i.removeAttribute &&
                    ['fill', 'stroke', 'stroke-width', 'stroke'].forEach((t) =>
                      i.removeAttribute(t)
                    ),
                    t.appendChild(i);
                });
                let s = 0;
                [].forEach.call(i.querySelectorAll('text tspan'), (t) => {
                  s += Number(t.getAttribute('dy'));
                });
                const a = h.createElementNS(d, 'tspan');
                (a.textContent = '​'),
                  u(a, { x: Number(e.getAttribute('x')), dy: -s }),
                  t.appendChild(a),
                  i.insertBefore(t, i.firstChild);
              }
            }

            attr(t, e, i, s) {
              const r = this.element;
              const o = D.symbolCustomAttribs;
              let n;
              let h;
              let l = this;
              let d;
              return (
                typeof t === 'string' &&
                  void 0 !== e &&
                  ((n = t), ((t = {})[n] = e)),
                typeof t === 'string'
                  ? (l = (this[`${t}Getter`] || this._defaultGetter).call(
                      this,
                      t,
                      r
                    ))
                  : (w(
                      t,
                      function (e, i) {
                        (d = !1),
                          s || a(this, i),
                          this.symbolName &&
                            o.indexOf(i) !== -1 &&
                            (h || (this.symbolAttr(t), (h = !0)), (d = !0)),
                          this.rotation &&
                            (i === 'x' || i === 'y') &&
                            (this.doTransform = !0),
                          d ||
                            (this[`${i}Setter`] || this._defaultSetter).call(
                              this,
                              e,
                              i,
                              r
                            );
                      },
                      this
                    ),
                    this.afterSetters()),
                i && i.call(this),
                l
              );
            }

            clip(t) {
              if (t && !t.clipPath) {
                const e = `${O()}-`;
                const i = this.renderer
                  .createElement('clipPath')
                  .attr({ id: e })
                  .add(this.renderer.defs);
                y(t, { clipPath: i, id: e, count: 0 }), t.add(i);
              }
              return this.attr(
                'clip-path',
                t ? `url(${this.renderer.url}#${t.id})` : 'none'
              );
            }

            crisp(t, e) {
              const i = (Math.round((e = e || t.strokeWidth || 0)) % 2) / 2;
              return (
                (t.x = Math.floor(t.x || this.x || 0) + i),
                (t.y = Math.floor(t.y || this.y || 0) + i),
                (t.width = Math.floor((t.width || this.width || 0) - 2 * i)),
                (t.height = Math.floor((t.height || this.height || 0) - 2 * i)),
                m(t.strokeWidth) && (t.strokeWidth = e),
                t
              );
            }

            complexColor(t, i, s) {
              const r = this.renderer;
              let o;
              let a;
              let n;
              let h;
              let l;
              let d;
              let c;
              let p;
              let u;
              let g;
              let f = [];
              let x;
              b(
                this.renderer,
                'complexColor',
                { args: arguments },
                function () {
                  if (
                    (t.radialGradient
                      ? (a = 'radialGradient')
                      : t.linearGradient && (a = 'linearGradient'),
                    a)
                  ) {
                    if (
                      ((n = t[a]),
                      (l = r.gradients),
                      (d = t.stops),
                      (u = s.radialReference),
                      v(n) &&
                        (t[a] = n =
                          {
                            x1: n[0],
                            y1: n[1],
                            x2: n[2],
                            y2: n[3],
                            gradientUnits: 'userSpaceOnUse',
                          }),
                      a === 'radialGradient' &&
                        u &&
                        !m(n.gradientUnits) &&
                        ((h = n),
                        (n = M(n, r.getRadialAttr(u, h), {
                          gradientUnits: 'userSpaceOnUse',
                        }))),
                      w(n, function (t, e) {
                        e !== 'id' && f.push(e, t);
                      }),
                      w(d, function (t) {
                        f.push(t);
                      }),
                      l[(f = f.join(','))])
                    )
                      g = l[f].attr('id');
                    else {
                      n.id = g = O();
                      const t = (l[f] = r.createElement(a).attr(n).add(r.defs));
                      (t.radAttr = h),
                        (t.stops = []),
                        d.forEach(function (i) {
                          i[1].indexOf('rgba') === 0
                            ? ((c = (o = e.parse(i[1])).get('rgb')),
                              (p = o.get('a')))
                            : ((c = i[1]), (p = 1));
                          const s = r
                            .createElement('stop')
                            .attr({
                              offset: i[0],
                              'stop-color': c,
                              'stop-opacity': p,
                            })
                            .add(t);
                          t.stops.push(s);
                        });
                    }
                    (x = `url(${r.url}#${g})`),
                      s.setAttribute(i, x),
                      (s.gradient = f),
                      (t.toString = function () {
                        return x;
                      });
                  }
                }
              );
            }

            css(t) {
              const e = this.styles;
              const i = {};
              const s = this.element;
              let r;
              let o = !e;
              if (
                (e &&
                  w(t, function (t, s) {
                    e && e[s] !== t && ((i[s] = t), (o = !0));
                  }),
                o)
              ) {
                e && (t = y(e, i)),
                  t.width === null || t.width === 'auto'
                    ? delete this.textWidth
                    : s.nodeName.toLowerCase() === 'text' &&
                      t.width &&
                      (r = this.textWidth = A(t.width)),
                  y(this.styles, t),
                  r && !l && this.renderer.forExport && delete t.width;
                const o = M(t);
                s.namespaceURI === this.SVG_NS &&
                  (['textOutline', 'textOverflow', 'width'].forEach(
                    (t) => o && delete o[t]
                  ),
                  o.color && (o.fill = o.color)),
                  f(s, o);
              }
              return (
                this.added &&
                  (this.element.nodeName === 'text' &&
                    this.renderer.buildText(this),
                  t.textOutline && this.applyTextOutline(t.textOutline)),
                this
              );
            }

            dashstyleSetter(t) {
              let e;
              let i = this['stroke-width'];
              if ((i === 'inherit' && (i = 1), (t = t && t.toLowerCase()))) {
                const s = t
                  .replace('shortdashdotdot', '3,1,1,1,1,1,')
                  .replace('shortdashdot', '3,1,1,1')
                  .replace('shortdot', '1,1,')
                  .replace('shortdash', '3,1,')
                  .replace('longdash', '8,3,')
                  .replace(/dot/g, '1,3,')
                  .replace('dash', '4,3,')
                  .replace(/,$/, '')
                  .split(',');
                for (e = s.length; e--; ) s[e] = `${A(s[e]) * T(i, NaN)}`;
                (t = s.join(',').replace(/NaN/g, 'none')),
                  this.element.setAttribute('stroke-dasharray', t);
              }
            }

            destroy() {
              const t = this;
              const e = t.element || {};
              const i = t.renderer;
              const s = e.ownerSVGElement;
              let r = (e.nodeName === 'SPAN' && t.parentGroup) || void 0;
              let o;
              let n;
              if (
                ((e.onclick =
                  e.onmouseout =
                  e.onmouseover =
                  e.onmousemove =
                  e.point =
                    null),
                a(t),
                t.clipPath && s)
              ) {
                const e = t.clipPath;
                [].forEach.call(
                  s.querySelectorAll('[clip-path],[CLIP-PATH]'),
                  function (t) {
                    t.getAttribute('clip-path').indexOf(e.element.id) > -1 &&
                      t.removeAttribute('clip-path');
                  }
                ),
                  (t.clipPath = e.destroy());
              }
              if (((t.connector = t.connector?.destroy()), t.stops)) {
                for (n = 0; n < t.stops.length; n++) t.stops[n].destroy();
                (t.stops.length = 0), (t.stops = void 0);
              }
              for (
                t.safeRemoveChild(e);
                r && r.div && r.div.childNodes.length === 0;

              )
                (o = r.parentGroup),
                  t.safeRemoveChild(r.div),
                  delete r.div,
                  (r = o);
              t.alignTo && x(i.alignedObjects, t),
                w(t, function (e, i) {
                  t[i] &&
                    t[i].parentGroup === t &&
                    t[i].destroy &&
                    t[i].destroy(),
                    delete t[i];
                });
            }

            dSetter(t, e, i) {
              v(t) &&
                (typeof t[0] === 'string' &&
                  (t = this.renderer.pathToSegments(t)),
                (this.pathArray = t),
                (t = t.reduce(
                  (t, e, i) =>
                    e && e.join
                      ? (i ? `${t} ` : '') + e.join(' ')
                      : (e || '').toString(),
                  ''
                ))),
                /(NaN| {2}|^$)/.test(t) && (t = 'M 0 0'),
                this[e] !== t && (i.setAttribute(e, t), (this[e] = t));
            }

            fillSetter(t, e, i) {
              typeof t === 'string'
                ? i.setAttribute(e, t)
                : t && this.complexColor(t, e, i);
            }

            hrefSetter(t, e, i) {
              i.setAttributeNS('http://www.w3.org/1999/xlink', e, t);
            }

            getBBox(t, e) {
              let i;
              let s;
              let r;
              let o;
              const {
                alignValue: a,
                element: n,
                renderer: h,
                styles: l,
                textStr: d,
              } = this;
              const { cache: c, cacheKeys: p } = h;
              const u = n.namespaceURI === this.SVG_NS;
              const g = T(e, this.rotation, 0);
              const x = h.styledMode
                ? n && D.prototype.getStyle.call(n, 'font-size')
                : l.fontSize;
              if (
                (m(d) &&
                  ((o = d.toString()).indexOf('<') === -1 &&
                    (o = o.replace(/[0-9]/g, '0')),
                  (o += [
                    '',
                    h.rootFontSize,
                    x,
                    g,
                    this.textWidth,
                    a,
                    l.textOverflow,
                    l.fontWeight,
                  ].join(','))),
                o && !t && (i = c[o]),
                !i)
              ) {
                if (u || h.forExport) {
                  try {
                    (r =
                      this.fakeTS &&
                      function (t) {
                        const e = n.querySelector('.highcharts-text-outline');
                        e && f(e, { display: t });
                      }),
                      S(r) && r('none'),
                      (i = n.getBBox
                        ? y({}, n.getBBox())
                        : {
                            width: n.offsetWidth,
                            height: n.offsetHeight,
                            x: 0,
                            y: 0,
                          }),
                      S(r) && r('');
                  } catch (t) {}
                  (!i || i.width < 0) &&
                    (i = { x: 0, y: 0, width: 0, height: 0 });
                } else i = this.htmlGetBBox();
                (s = i.height),
                  u &&
                    (i.height = s =
                      { '11px,17': 14, '13px,20': 16 }[
                        `${x || ''},${Math.round(s)}`
                      ] || s),
                  g && (i = this.getRotatedBox(i, g));
              }
              if (o && (d === '' || i.height > 0)) {
                for (; p.length > 250; ) delete c[p.shift()];
                c[o] || p.push(o), (c[o] = i);
              }
              return i;
            }

            getRotatedBox(t, e) {
              const { x: i, y: s, width: r, height: o } = t;
              const {
                alignValue: a,
                translateY: h,
                rotationOriginX: l = 0,
                rotationOriginY: d = 0,
              } = this;
              const c = { right: 1, center: 0.5 }[a || 0] || 0;
              const p =
                Number(this.element.getAttribute('y') || 0) - (h ? 0 : s);
              const u = e * n;
              const g = (e - 90) * n;
              const f = Math.cos(u);
              const m = Math.sin(u);
              const x = r * f;
              const y = r * m;
              const b = Math.cos(g);
              const v = Math.sin(g);
              const [[S, k], [C, M]] = [l, d].map((t) => [t - t * f, t * m]);
              const w = i + c * (r - x) + S + M + p * b;
              const T = w + x;
              const A = T - o * b;
              const P = A - x;
              const L = s + p - c * y - k + C + p * v;
              const O = L + y;
              const D = O - o * v;
              const E = D - y;
              const I = Math.min(w, T, A, P);
              const j = Math.min(L, O, D, E);
              const B = Math.max(w, T, A, P) - I;
              const R = Math.max(L, O, D, E) - j;
              return { x: I, y: j, width: B, height: R };
            }

            getStyle(t) {
              return c
                .getComputedStyle(this.element || this, '')
                .getPropertyValue(t);
            }

            hasClass(t) {
              return `${this.attr('class')}`.split(' ').indexOf(t) !== -1;
            }

            hide() {
              return this.attr({ visibility: 'hidden' });
            }

            htmlGetBBox() {
              return { height: 0, width: 0, x: 0, y: 0 };
            }

            constructor(t, e) {
              (this.onEvents = {}),
                (this.opacity = 1),
                (this.SVG_NS = d),
                (this.element =
                  e === 'span' || e === 'body'
                    ? g(e)
                    : h.createElementNS(this.SVG_NS, e)),
                (this.renderer = t),
                (this.styles = {}),
                b(this, 'afterInit');
            }

            on(t, e) {
              const { onEvents: i } = this;
              return i[t] && i[t](), (i[t] = p(this.element, t, e)), this;
            }

            opacitySetter(t, e, i) {
              const s = Number(Number(t).toFixed(3));
              (this.opacity = s), i.setAttribute(e, s);
            }

            removeClass(t) {
              return this.attr(
                'class',
                `${this.attr('class')}`
                  .replace(C(t) ? RegExp(`(^| )${t}( |$)`) : t, ' ')
                  .replace(/ +/g, ' ')
                  .trim()
              );
            }

            removeTextOutline() {
              const t = this.element.querySelector(
                'tspan.highcharts-text-outline'
              );
              t && this.safeRemoveChild(t);
            }

            safeRemoveChild(t) {
              const e = t.parentNode;
              e && e.removeChild(t);
            }

            setRadialReference(t) {
              const e =
                this.element.gradient &&
                this.renderer.gradients[this.element.gradient];
              return (
                (this.element.radialReference = t),
                e &&
                  e.radAttr &&
                  e.animate(this.renderer.getRadialAttr(t, e.radAttr)),
                this
              );
            }

            setTextPath(t, e) {
              e = M(
                !0,
                {
                  enabled: !0,
                  attributes: {
                    dy: -5,
                    startOffset: '50%',
                    textAnchor: 'middle',
                  },
                },
                e
              );
              const i = this.renderer.url;
              const s = this.text || this;
              const r = s.textPath;
              const { attributes: o, enabled: a } = e;
              if (((t = t || (r && r.path)), r && r.undo(), t && a)) {
                const e = p(s, 'afterModifyTree', (e) => {
                  if (t && a) {
                    let r = t.attr('id');
                    r || t.attr('id', (r = O()));
                    const a = { x: 0, y: 0 };
                    m(o.dx) && ((a.dx = o.dx), delete o.dx),
                      m(o.dy) && ((a.dy = o.dy), delete o.dy),
                      s.attr(a),
                      this.attr({ transform: '' }),
                      this.box && (this.box = this.box.destroy());
                    const n = e.nodes.slice(0);
                    (e.nodes.length = 0),
                      (e.nodes[0] = {
                        tagName: 'textPath',
                        attributes: y(o, {
                          'text-anchor': o.textAnchor,
                          href: `${i}#${r}`,
                        }),
                        children: n,
                      });
                  }
                });
                s.textPath = { path: t, undo: e };
              } else s.attr({ dx: 0, dy: 0 }), delete s.textPath;
              return (
                this.added && ((s.textCache = ''), this.renderer.buildText(s)),
                this
              );
            }

            shadow(t) {
              const { renderer: e } = this;
              const i = M(
                this.parentGroup?.rotation === 90
                  ? { offsetX: -1, offsetY: -1 }
                  : {},
                k(t) ? t : {}
              );
              const s = e.shadowDefinition(i);
              return this.attr({ filter: t ? `url(${e.url}#${s})` : 'none' });
            }

            show(t = !0) {
              return this.attr({ visibility: t ? 'inherit' : 'visible' });
            }

            'stroke-widthSetter'(t, e, i) {
              (this[e] = t), i.setAttribute(e, t);
            }

            strokeWidth() {
              if (!this.renderer.styledMode) return this['stroke-width'] || 0;
              const t = this.getStyle('stroke-width');
              let e = 0;
              let i;
              return (
                /px$/.test(t)
                  ? (e = A(t))
                  : t !== '' &&
                    (u((i = h.createElementNS(d, 'rect')), {
                      width: t,
                      'stroke-width': 0,
                    }),
                    this.element.parentNode.appendChild(i),
                    (e = i.getBBox().width),
                    i.parentNode.removeChild(i)),
                e
              );
            }

            symbolAttr(t) {
              const e = this;
              D.symbolCustomAttribs.forEach(function (i) {
                e[i] = T(t[i], e[i]);
              }),
                e.attr({
                  d: e.renderer.symbols[e.symbolName](
                    e.x,
                    e.y,
                    e.width,
                    e.height,
                    e
                  ),
                });
            }

            textSetter(t) {
              t !== this.textStr &&
                (delete this.textPxLength,
                (this.textStr = t),
                this.added && this.renderer.buildText(this));
            }

            titleSetter(t) {
              const e = this.element;
              const i =
                e.getElementsByTagName('title')[0] ||
                h.createElementNS(this.SVG_NS, 'title');
              e.insertBefore
                ? e.insertBefore(i, e.firstChild)
                : e.appendChild(i),
                (i.textContent = P(T(t, ''), [/<[^>]*>/g, ''])
                  .replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>'));
            }

            toFront() {
              const t = this.element;
              return t.parentNode.appendChild(t), this;
            }

            translate(t, e) {
              return this.attr({ translateX: t, translateY: e });
            }

            updateTransform(t = 'transform') {
              const {
                element: e,
                matrix: i,
                rotation: s = 0,
                rotationOriginX: r,
                rotationOriginY: o,
                scaleX: a,
                scaleY: n,
                translateX: h = 0,
                translateY: l = 0,
              } = this;
              const d = [`translate(${h},${l})`];
              m(i) && d.push(`matrix(${i.join(',')})`),
                s &&
                  (d.push(
                    `rotate(${s} ${T(r, e.getAttribute('x'), 0)} ${T(
                      o,
                      e.getAttribute('y') || 0
                    )})`
                  ),
                  this.text?.element.tagName === 'SPAN' &&
                    this.text.attr({
                      rotation: s,
                      rotationOriginX: (r || 0) - this.padding,
                      rotationOriginY: (o || 0) - this.padding,
                    })),
                (m(a) || m(n)) && d.push(`scale(${T(a, 1)} ${T(n, 1)})`),
                d.length &&
                  !(this.text || this).textPath &&
                  e.setAttribute(t, d.join(' '));
            }

            visibilitySetter(t, e, i) {
              t === 'inherit'
                ? i.removeAttribute(e)
                : this[e] !== t && i.setAttribute(e, t),
                (this[e] = t);
            }

            xGetter(t) {
              return (
                this.element.nodeName === 'circle' &&
                  (t === 'x' ? (t = 'cx') : t === 'y' && (t = 'cy')),
                this._defaultGetter(t)
              );
            }

            zIndexSetter(t, e) {
              const i = this.renderer;
              const s = this.parentGroup;
              const r = (s || i).element || i.box;
              const o = this.element;
              const a = r === i.box;
              let n;
              let h;
              let l;
              let d = !1;
              let c;
              let p = this.added;
              let u;
              if (
                (m(t)
                  ? (o.setAttribute('data-z-index', t),
                    (t = +t),
                    this[e] === t && (p = !1))
                  : m(this[e]) && o.removeAttribute('data-z-index'),
                (this[e] = t),
                p)
              ) {
                for (
                  (t = this.zIndex) && s && (s.handleZ = !0),
                    u = (n = r.childNodes).length - 1;
                  u >= 0 && !d;
                  u--
                )
                  (c = !m((l = (h = n[u]).getAttribute('data-z-index')))),
                    h !== o &&
                      (t < 0 && c && !a && !u
                        ? (r.insertBefore(o, n[u]), (d = !0))
                        : (A(l) <= t || (c && (!m(t) || t >= 0))) &&
                          (r.insertBefore(o, n[u + 1]), (d = !0)));
                d || (r.insertBefore(o, n[a ? 3 : 0]), (d = !0));
              }
              return d;
            }
          }
          return (
            (D.symbolCustomAttribs = [
              'anchorX',
              'anchorY',
              'clockwise',
              'end',
              'height',
              'innerR',
              'r',
              'start',
              'width',
              'x',
              'y',
            ]),
            (D.prototype.strokeSetter = D.prototype.fillSetter),
            (D.prototype.yGetter = D.prototype.xGetter),
            (D.prototype.matrixSetter =
              D.prototype.rotationOriginXSetter =
              D.prototype.rotationOriginYSetter =
              D.prototype.rotationSetter =
              D.prototype.scaleXSetter =
              D.prototype.scaleYSetter =
              D.prototype.translateXSetter =
              D.prototype.translateYSetter =
              D.prototype.verticalAlignSetter =
                function (t, e) {
                  (this[e] = t), (this.doTransform = !0);
                }),
            D
          );
        }
      ),
      i(
        e,
        'Core/Renderer/SVG/SVGLabel.js',
        [e['Core/Renderer/SVG/SVGElement.js'], e['Core/Utilities.js']],
        function (t, e) {
          const {
            defined: i,
            extend: s,
            isNumber: r,
            merge: o,
            pick: a,
            removeEvent: n,
          } = e;
          class h extends t {
            constructor(t, e, i, s, r, o, a, n, l, d) {
              let c;
              super(t, 'g'),
                (this.paddingLeftSetter = this.paddingSetter),
                (this.paddingRightSetter = this.paddingSetter),
                (this.textStr = e),
                (this.x = i),
                (this.y = s),
                (this.anchorX = o),
                (this.anchorY = a),
                (this.baseline = l),
                (this.className = d),
                this.addClass(
                  d === 'button' ? 'highcharts-no-tooltip' : 'highcharts-label'
                ),
                d && this.addClass(`highcharts-${d}`),
                (this.text = t.text(void 0, 0, 0, n).attr({ zIndex: 1 })),
                typeof r === 'string' &&
                  ((c = /^url\((.*?)\)$/.test(r)) ||
                    this.renderer.symbols[r]) &&
                  (this.symbolKey = r),
                (this.bBox = h.emptyBBox),
                (this.padding = 3),
                (this.baselineOffset = 0),
                (this.needsBox = t.styledMode || c),
                (this.deferredAttr = {}),
                (this.alignFactor = 0);
            }

            alignSetter(t) {
              const e = { left: 0, center: 0.5, right: 1 }[t];
              e !== this.alignFactor &&
                ((this.alignFactor = e),
                this.bBox &&
                  r(this.xSetting) &&
                  this.attr({ x: this.xSetting }));
            }

            anchorXSetter(t, e) {
              (this.anchorX = t),
                this.boxAttr(
                  e,
                  Math.round(t) - this.getCrispAdjust() - this.xSetting
                );
            }

            anchorYSetter(t, e) {
              (this.anchorY = t), this.boxAttr(e, t - this.ySetting);
            }

            boxAttr(t, e) {
              this.box ? this.box.attr(t, e) : (this.deferredAttr[t] = e);
            }

            css(e) {
              if (e) {
                const t = {};
                (e = o(e)),
                  h.textProps.forEach((i) => {
                    void 0 !== e[i] && ((t[i] = e[i]), delete e[i]);
                  }),
                  this.text.css(t),
                  'fontSize' in t || 'fontWeight' in t
                    ? this.updateTextPadding()
                    : ('width' in t || 'textOverflow' in t) &&
                      this.updateBoxSize();
              }
              return t.prototype.css.call(this, e);
            }

            destroy() {
              n(this.element, 'mouseenter'),
                n(this.element, 'mouseleave'),
                this.text && this.text.destroy(),
                this.box && (this.box = this.box.destroy()),
                t.prototype.destroy.call(this);
            }

            fillSetter(t, e) {
              t && (this.needsBox = !0), (this.fill = t), this.boxAttr(e, t);
            }

            getBBox(t, e) {
              this.textStr &&
                this.bBox.width === 0 &&
                this.bBox.height === 0 &&
                this.updateBoxSize();
              const {
                padding: i,
                height: s = 0,
                translateX: r = 0,
                translateY: o = 0,
                width: n = 0,
              } = this;
              const h = a(this.paddingLeft, i);
              const l = e ?? (this.rotation || 0);
              let d = {
                width: n,
                height: s,
                x: r + this.bBox.x - h,
                y: o + this.bBox.y - i + this.baselineOffset,
              };
              return l && (d = this.getRotatedBox(d, l)), d;
            }

            getCrispAdjust() {
              return this.renderer.styledMode && this.box
                ? (this.box.strokeWidth() % 2) / 2
                : ((this['stroke-width']
                    ? parseInt(this['stroke-width'], 10)
                    : 0) %
                    2) /
                    2;
            }

            heightSetter(t) {
              this.heightSetting = t;
            }

            onAdd() {
              this.text.add(this),
                this.attr({
                  text: a(this.textStr, ''),
                  x: this.x || 0,
                  y: this.y || 0,
                }),
                this.box &&
                  i(this.anchorX) &&
                  this.attr({ anchorX: this.anchorX, anchorY: this.anchorY });
            }

            paddingSetter(t, e) {
              r(t)
                ? t !== this[e] && ((this[e] = t), this.updateTextPadding())
                : (this[e] = void 0);
            }

            rSetter(t, e) {
              this.boxAttr(e, t);
            }

            strokeSetter(t, e) {
              (this.stroke = t), this.boxAttr(e, t);
            }

            'stroke-widthSetter'(t, e) {
              t && (this.needsBox = !0),
                (this['stroke-width'] = t),
                this.boxAttr(e, t);
            }

            'text-alignSetter'(t) {
              this.textAlign = t;
            }

            textSetter(t) {
              void 0 !== t && this.text.attr({ text: t }),
                this.updateTextPadding();
            }

            updateBoxSize() {
              let t;
              const e = this.text;
              const o = {};
              const a = this.padding;
              const n = (this.bBox =
                (!r(this.widthSetting) ||
                  !r(this.heightSetting) ||
                  this.textAlign) &&
                i(e.textStr)
                  ? e.getBBox(void 0, 0)
                  : h.emptyBBox);
              (this.width = this.getPaddedWidth()),
                (this.height = (this.heightSetting || n.height || 0) + 2 * a);
              const l = this.renderer.fontMetrics(e);
              if (
                ((this.baselineOffset =
                  a +
                  Math.min(
                    (this.text.firstLineMetrics || l).b,
                    n.height || 1 / 0
                  )),
                this.heightSetting &&
                  (this.baselineOffset += (this.heightSetting - l.h) / 2),
                this.needsBox && !e.textPath)
              ) {
                if (!this.box) {
                  const t = (this.box = this.symbolKey
                    ? this.renderer.symbol(this.symbolKey)
                    : this.renderer.rect());
                  t.addClass(
                    (this.className === 'button'
                      ? ''
                      : 'highcharts-label-box') +
                      (this.className
                        ? ` highcharts-${this.className}-box`
                        : '')
                  ),
                    t.add(this);
                }
                (t = this.getCrispAdjust()),
                  (o.x = t),
                  (o.y = (this.baseline ? -this.baselineOffset : 0) + t),
                  (o.width = Math.round(this.width)),
                  (o.height = Math.round(this.height)),
                  this.box.attr(s(o, this.deferredAttr)),
                  (this.deferredAttr = {});
              }
            }

            updateTextPadding() {
              const t = this.text;
              if (!t.textPath) {
                this.updateBoxSize();
                const e = this.baseline ? 0 : this.baselineOffset;
                let s = a(this.paddingLeft, this.padding);
                i(this.widthSetting) &&
                  this.bBox &&
                  (this.textAlign === 'center' || this.textAlign === 'right') &&
                  (s +=
                    { center: 0.5, right: 1 }[this.textAlign] *
                    (this.widthSetting - this.bBox.width)),
                  (s !== t.x || e !== t.y) &&
                    (t.attr('x', s),
                    t.hasBoxWidthChanged && (this.bBox = t.getBBox(!0)),
                    void 0 !== e && t.attr('y', e)),
                  (t.x = s),
                  (t.y = e);
              }
            }

            widthSetter(t) {
              this.widthSetting = r(t) ? t : void 0;
            }

            getPaddedWidth() {
              const t = this.padding;
              const e = a(this.paddingLeft, t);
              const i = a(this.paddingRight, t);
              return (this.widthSetting || this.bBox.width || 0) + e + i;
            }

            xSetter(t) {
              (this.x = t),
                this.alignFactor &&
                  ((t -= this.alignFactor * this.getPaddedWidth()),
                  (this['forceAnimate:x'] = !0)),
                (this.xSetting = Math.round(t)),
                this.attr('translateX', this.xSetting);
            }

            ySetter(t) {
              (this.ySetting = this.y = Math.round(t)),
                this.attr('translateY', this.ySetting);
            }
          }
          return (
            (h.emptyBBox = { width: 0, height: 0, x: 0, y: 0 }),
            (h.textProps = [
              'color',
              'direction',
              'fontFamily',
              'fontSize',
              'fontStyle',
              'fontWeight',
              'lineHeight',
              'textAlign',
              'textDecoration',
              'textOutline',
              'textOverflow',
              'whiteSpace',
              'width',
            ]),
            h
          );
        }
      ),
      i(
        e,
        'Core/Renderer/SVG/Symbols.js',
        [e['Core/Utilities.js']],
        function (t) {
          const { defined: e, isNumber: i, pick: s } = t;
          function r(t, i, r, o, a) {
            const n = [];
            if (a) {
              const h = a.start || 0;
              const l = s(a.r, r);
              const d = s(a.r, o || r);
              const c = Math.abs((a.end || 0) - h - 2 * Math.PI) < 0.001;
              const p = (a.end || 0) - 0.001;
              const u = a.innerR;
              const g = s(a.open, c);
              const f = Math.cos(h);
              const m = Math.sin(h);
              const x = Math.cos(p);
              const y = Math.sin(p);
              const b = s(a.longArc, p - h - Math.PI < 0.001 ? 0 : 1);
              let v = [
                'A',
                l,
                d,
                0,
                b,
                s(a.clockwise, 1),
                t + l * x,
                i + d * y,
              ];
              (v.params = { start: h, end: p, cx: t, cy: i }),
                n.push(['M', t + l * f, i + d * m], v),
                e(u) &&
                  (((v = [
                    'A',
                    u,
                    u,
                    0,
                    b,
                    e(a.clockwise) ? 1 - a.clockwise : 0,
                    t + u * f,
                    i + u * m,
                  ]).params = { start: p, end: h, cx: t, cy: i }),
                  n.push(
                    g
                      ? ['M', t + u * x, i + u * y]
                      : ['L', t + u * x, i + u * y],
                    v
                  )),
                g || n.push(['Z']);
            }
            return n;
          }
          function o(t, e, i, s, r) {
            return r && r.r
              ? a(t, e, i, s, r)
              : [
                  ['M', t, e],
                  ['L', t + i, e],
                  ['L', t + i, e + s],
                  ['L', t, e + s],
                  ['Z'],
                ];
          }
          function a(t, e, i, s, r) {
            const o = r?.r || 0;
            return [
              ['M', t + o, e],
              ['L', t + i - o, e],
              ['A', o, o, 0, 0, 1, t + i, e + o],
              ['L', t + i, e + s - o],
              ['A', o, o, 0, 0, 1, t + i - o, e + s],
              ['L', t + o, e + s],
              ['A', o, o, 0, 0, 1, t, e + s - o],
              ['L', t, e + o],
              ['A', o, o, 0, 0, 1, t + o, e],
              ['Z'],
            ];
          }
          return {
            arc: r,
            callout(t, e, s, r, o) {
              const n = Math.min((o && o.r) || 0, s, r);
              const h = n + 6;
              const l = o && o.anchorX;
              const d = (o && o.anchorY) || 0;
              const c = a(t, e, s, r, { r: n });
              if (!i(l) || (l < s && l > 0 && d < r && d > 0)) return c;
              if (t + l > s - h) {
                if (d > e + h && d < e + r - h)
                  c.splice(
                    3,
                    1,
                    ['L', t + s, d - 6],
                    ['L', t + s + 6, d],
                    ['L', t + s, d + 6],
                    ['L', t + s, e + r - n]
                  );
                else if (l < s) {
                  const i = d < e + h;
                  const o = i ? e : e + r;
                  c.splice(i ? 2 : 5, 0, ['L', l, d], ['L', t + s - n, o]);
                } else
                  c.splice(
                    3,
                    1,
                    ['L', t + s, r / 2],
                    ['L', l, d],
                    ['L', t + s, r / 2],
                    ['L', t + s, e + r - n]
                  );
              } else if (t + l < h) {
                if (d > e + h && d < e + r - h)
                  c.splice(
                    7,
                    1,
                    ['L', t, d + 6],
                    ['L', t - 6, d],
                    ['L', t, d - 6],
                    ['L', t, e + n]
                  );
                else if (l > 0) {
                  const i = d < e + h;
                  const s = i ? e : e + r;
                  c.splice(i ? 1 : 6, 0, ['L', l, d], ['L', t + n, s]);
                } else
                  c.splice(
                    7,
                    1,
                    ['L', t, r / 2],
                    ['L', l, d],
                    ['L', t, r / 2],
                    ['L', t, e + n]
                  );
              } else
                d > r && l < s - h
                  ? c.splice(
                      5,
                      1,
                      ['L', l + 6, e + r],
                      ['L', l, e + r + 6],
                      ['L', l - 6, e + r],
                      ['L', t + n, e + r]
                    )
                  : d < 0 &&
                    l > h &&
                    c.splice(
                      1,
                      1,
                      ['L', l - 6, e],
                      ['L', l, e - 6],
                      ['L', l + 6, e],
                      ['L', s - n, e]
                    );
              return c;
            },
            circle(t, e, i, s) {
              return r(t + i / 2, e + s / 2, i / 2, s / 2, {
                start: 0.5 * Math.PI,
                end: 2.5 * Math.PI,
                open: !1,
              });
            },
            diamond(t, e, i, s) {
              return [
                ['M', t + i / 2, e],
                ['L', t + i, e + s / 2],
                ['L', t + i / 2, e + s],
                ['L', t, e + s / 2],
                ['Z'],
              ];
            },
            rect: o,
            roundedRect: a,
            square: o,
            triangle(t, e, i, s) {
              return [
                ['M', t + i / 2, e],
                ['L', t + i, e + s],
                ['L', t, e + s],
                ['Z'],
              ];
            },
            'triangle-down': function (t, e, i, s) {
              return [
                ['M', t, e],
                ['L', t + i, e],
                ['L', t + i / 2, e + s],
                ['Z'],
              ];
            },
          };
        }
      ),
      i(
        e,
        'Core/Renderer/SVG/TextBuilder.js',
        [
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Globals.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { doc: s, SVG_NS: r, win: o } = e;
          const {
            attr: a,
            extend: n,
            fireEvent: h,
            isString: l,
            objectEach: d,
            pick: c,
          } = i;
          return class {
            constructor(t) {
              const e = t.styles;
              (this.renderer = t.renderer),
                (this.svgElement = t),
                (this.width = t.textWidth),
                (this.textLineHeight = e && e.lineHeight),
                (this.textOutline = e && e.textOutline),
                (this.ellipsis = !!(e && e.textOverflow === 'ellipsis')),
                (this.noWrap = !!(e && e.whiteSpace === 'nowrap'));
            }

            buildSVG() {
              const e = this.svgElement;
              const i = e.element;
              const r = e.renderer;
              const o = c(e.textStr, '').toString();
              const a = o.indexOf('<') !== -1;
              const n = i.childNodes;
              const h = !e.added && r.box;
              const d = [
                o,
                this.ellipsis,
                this.noWrap,
                this.textLineHeight,
                this.textOutline,
                e.getStyle('font-size'),
                this.width,
              ].join(',');
              if (d !== e.textCache) {
                (e.textCache = d), delete e.actualWidth;
                for (let t = n.length; t--; ) i.removeChild(n[t]);
                if (
                  a ||
                  this.ellipsis ||
                  this.width ||
                  e.textPath ||
                  (o.indexOf(' ') !== -1 &&
                    (!this.noWrap || /<br.*?>/g.test(o)))
                ) {
                  if (o !== '') {
                    h && h.appendChild(i);
                    const s = new t(o);
                    this.modifyTree(s.nodes),
                      s.addToDOM(i),
                      this.modifyDOM(),
                      this.ellipsis &&
                        (i.textContent || '').indexOf('…') !== -1 &&
                        e.attr(
                          'title',
                          this.unescapeEntities(e.textStr || '', [
                            '&lt;',
                            '&gt;',
                          ])
                        ),
                      h && h.removeChild(i);
                  }
                } else
                  i.appendChild(s.createTextNode(this.unescapeEntities(o)));
                l(this.textOutline) &&
                  e.applyTextOutline &&
                  e.applyTextOutline(this.textOutline);
              }
            }

            modifyDOM() {
              let t;
              const e = this.svgElement;
              const i = a(e.element, 'x');
              for (e.firstLineMetrics = void 0; (t = e.element.firstChild); )
                if (/^[\s\u200B]*$/.test(t.textContent || ' '))
                  e.element.removeChild(t);
                else break;
              [].forEach.call(
                e.element.querySelectorAll('tspan.highcharts-br'),
                (t, s) => {
                  t.nextSibling &&
                    t.previousSibling &&
                    (s === 0 &&
                      t.previousSibling.nodeType === 1 &&
                      (e.firstLineMetrics = e.renderer.fontMetrics(
                        t.previousSibling
                      )),
                    a(t, { dy: this.getLineHeight(t.nextSibling), x: i }));
                }
              );
              const n = this.width || 0;
              if (!n) return;
              const h = (t, o) => {
                const h = t.textContent || '';
                const l = h.replace(/([^\^])-/g, '$1- ').split(' ');
                const d =
                  !this.noWrap &&
                  (l.length > 1 || e.element.childNodes.length > 1);
                const c = this.getLineHeight(o);
                let p = 0;
                let u = e.actualWidth;
                if (this.ellipsis)
                  h &&
                    this.truncate(
                      t,
                      h,
                      void 0,
                      0,
                      Math.max(0, n - 0.8 * c),
                      (t, e) => `${t.substring(0, e)}…`
                    );
                else if (d) {
                  const h = [];
                  const d = [];
                  for (; o.firstChild && o.firstChild !== t; )
                    d.push(o.firstChild), o.removeChild(o.firstChild);
                  for (; l.length; )
                    l.length &&
                      !this.noWrap &&
                      p > 0 &&
                      (h.push(t.textContent || ''),
                      (t.textContent = l.join(' ').replace(/- /g, '-'))),
                      this.truncate(
                        t,
                        void 0,
                        l,
                        (p === 0 && u) || 0,
                        n,
                        (t, e) => l.slice(0, e).join(' ').replace(/- /g, '-')
                      ),
                      (u = e.actualWidth),
                      p++;
                  d.forEach((e) => {
                    o.insertBefore(e, t);
                  }),
                    h.forEach((e) => {
                      o.insertBefore(s.createTextNode(e), t);
                      const n = s.createElementNS(r, 'tspan');
                      (n.textContent = '​'),
                        a(n, { dy: c, x: i }),
                        o.insertBefore(n, t);
                    });
                }
              };
              const l = (t) => {
                [].slice.call(t.childNodes).forEach((i) => {
                  i.nodeType === o.Node.TEXT_NODE
                    ? h(i, t)
                    : (i.className.baseVal.indexOf('highcharts-br') !== -1 &&
                        (e.actualWidth = 0),
                      l(i));
                });
              };
              l(e.element);
            }

            getLineHeight(t) {
              const e = t.nodeType === o.Node.TEXT_NODE ? t.parentElement : t;
              return this.textLineHeight
                ? parseInt(this.textLineHeight.toString(), 10)
                : this.renderer.fontMetrics(e || this.svgElement.element).h;
            }

            modifyTree(t) {
              const e = (i, s) => {
                const {
                  attributes: r = {},
                  children: o,
                  style: a = {},
                  tagName: h,
                } = i;
                const l = this.renderer.styledMode;
                if (
                  (h === 'b' || h === 'strong'
                    ? l
                      ? (r.class = 'highcharts-strong')
                      : (a.fontWeight = 'bold')
                    : (h === 'i' || h === 'em') &&
                      (l
                        ? (r.class = 'highcharts-emphasized')
                        : (a.fontStyle = 'italic')),
                  a && a.color && (a.fill = a.color),
                  h === 'br')
                ) {
                  (r.class = 'highcharts-br'), (i.textContent = '​');
                  const e = t[s + 1];
                  e &&
                    e.textContent &&
                    (e.textContent = e.textContent.replace(/^ +/gm, ''));
                } else
                  h === 'a' &&
                    o &&
                    o.some((t) => t.tagName === '#text') &&
                    (i.children = [{ children: o, tagName: 'tspan' }]);
                h !== '#text' && h !== 'a' && (i.tagName = 'tspan'),
                  n(i, { attributes: r, style: a }),
                  o && o.filter((t) => t.tagName !== '#text').forEach(e);
              };
              t.forEach(e), h(this.svgElement, 'afterModifyTree', { nodes: t });
            }

            truncate(t, e, i, s, r, o) {
              let a;
              let n;
              const h = this.svgElement;
              const { rotation: l } = h;
              const d = [];
              let c = i ? 1 : 0;
              let p = (e || i || '').length;
              let u = p;
              const g = function (e, r) {
                const o = r || e;
                const a = t.parentNode;
                if (a && void 0 === d[o] && a.getSubStringLength)
                  try {
                    d[o] = s + a.getSubStringLength(0, i ? o + 1 : o);
                  } catch (t) {}
                return d[o];
              };
              if (((h.rotation = 0), s + (n = g(t.textContent.length)) > r)) {
                for (; c <= p; )
                  (u = Math.ceil((c + p) / 2)),
                    i && (a = o(i, u)),
                    (n = g(u, a && a.length - 1)),
                    c === p ? (c = p + 1) : n > r ? (p = u - 1) : (c = u);
                p === 0
                  ? (t.textContent = '')
                  : (e && p === e.length - 1) ||
                    (t.textContent = a || o(e || i, u));
              }
              i && i.splice(0, u), (h.actualWidth = n), (h.rotation = l);
            }

            unescapeEntities(t, e) {
              return (
                d(this.renderer.escapes, function (i, s) {
                  (e && e.indexOf(i) !== -1) ||
                    (t = t.toString().replace(RegExp(i, 'g'), s));
                }),
                t
              );
            }
          };
        }
      ),
      i(
        e,
        'Core/Renderer/SVG/SVGRenderer.js',
        [
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Color/Color.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/RendererRegistry.js'],
          e['Core/Renderer/SVG/SVGElement.js'],
          e['Core/Renderer/SVG/SVGLabel.js'],
          e['Core/Renderer/SVG/Symbols.js'],
          e['Core/Renderer/SVG/TextBuilder.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o, a, n, h) {
          let l;
          const {
            charts: d,
            deg2rad: c,
            doc: p,
            isFirefox: u,
            isMS: g,
            isWebKit: f,
            noop: m,
            SVG_NS: x,
            symbolSizes: y,
            win: b,
          } = i;
          const {
            addEvent: v,
            attr: S,
            createElement: k,
            css: C,
            defined: M,
            destroyObjectProperties: w,
            extend: T,
            isArray: A,
            isNumber: P,
            isObject: L,
            isString: O,
            merge: D,
            pick: E,
            pInt: I,
            replaceNested: j,
            uniqueKey: B,
          } = h;
          class R {
            constructor(t, e, i, s, r, o, a) {
              let n;
              let h;
              const l = this.createElement('svg').attr({
                version: '1.1',
                class: 'highcharts-root',
              });
              const d = l.element;
              a || l.css(this.getStyle(s || {})),
                t.appendChild(d),
                S(t, 'dir', 'ltr'),
                t.innerHTML.indexOf('xmlns') === -1 &&
                  S(d, 'xmlns', this.SVG_NS),
                (this.box = d),
                (this.boxWrapper = l),
                (this.alignedObjects = []),
                (this.url = this.getReferenceURL()),
                this.createElement('desc')
                  .add()
                  .element.appendChild(
                    p.createTextNode('Created with Highcharts 11.4.1')
                  ),
                (this.defs = this.createElement('defs').add()),
                (this.allowHTML = o),
                (this.forExport = r),
                (this.styledMode = a),
                (this.gradients = {}),
                (this.cache = {}),
                (this.cacheKeys = []),
                (this.imgCount = 0),
                (this.rootFontSize = l.getStyle('font-size')),
                this.setSize(e, i, !1),
                u &&
                  t.getBoundingClientRect &&
                  ((n = function () {
                    C(t, { left: 0, top: 0 }),
                      (h = t.getBoundingClientRect()),
                      C(t, {
                        left: `${Math.ceil(h.left) - h.left}px`,
                        top: `${Math.ceil(h.top) - h.top}px`,
                      });
                  })(),
                  (this.unSubPixelFix = v(b, 'resize', n)));
            }

            definition(e) {
              return new t([e]).addToDOM(this.defs.element);
            }

            getReferenceURL() {
              if ((u || f) && p.getElementsByTagName('base').length) {
                if (!M(l)) {
                  const e = B();
                  const i = new t([
                    {
                      tagName: 'svg',
                      attributes: { width: 8, height: 8 },
                      children: [
                        {
                          tagName: 'defs',
                          children: [
                            {
                              tagName: 'clipPath',
                              attributes: { id: e },
                              children: [
                                {
                                  tagName: 'rect',
                                  attributes: { width: 4, height: 4 },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          tagName: 'rect',
                          attributes: {
                            id: 'hitme',
                            width: 8,
                            height: 8,
                            'clip-path': `url(#${e})`,
                            fill: 'rgba(0,0,0,0.001)',
                          },
                        },
                      ],
                    },
                  ]).addToDOM(p.body);
                  C(i, { position: 'fixed', top: 0, left: 0, zIndex: 9e5 });
                  const s = p.elementFromPoint(6, 6);
                  (l = (s && s.id) === 'hitme'), p.body.removeChild(i);
                }
                if (l)
                  return j(
                    b.location.href.split('#')[0],
                    [/<[^>]*>/g, ''],
                    [/([\('\)])/g, '\\$1'],
                    [/ /g, '%20']
                  );
              }
              return '';
            }

            getStyle(t) {
              return (
                (this.style = T(
                  {
                    fontFamily: 'Helvetica, Arial, sans-serif',
                    fontSize: '1rem',
                  },
                  t
                )),
                this.style
              );
            }

            setStyle(t) {
              this.boxWrapper.css(this.getStyle(t));
            }

            isHidden() {
              return !this.boxWrapper.getBBox().width;
            }

            destroy() {
              const t = this.defs;
              return (
                (this.box = null),
                (this.boxWrapper = this.boxWrapper.destroy()),
                w(this.gradients || {}),
                (this.gradients = null),
                (this.defs = t.destroy()),
                this.unSubPixelFix && this.unSubPixelFix(),
                (this.alignedObjects = null),
                null
              );
            }

            createElement(t) {
              return new this.Element(this, t);
            }

            getRadialAttr(t, e) {
              return {
                cx: t[0] - t[2] / 2 + (e.cx || 0) * t[2],
                cy: t[1] - t[2] / 2 + (e.cy || 0) * t[2],
                r: (e.r || 0) * t[2],
              };
            }

            shadowDefinition(t) {
              const e = [
                `highcharts-drop-shadow-${this.chartIndex}`,
                ...Object.keys(t).map((e) => `${e}-${t[e]}`),
              ]
                .join('-')
                .toLowerCase()
                .replace(/[^a-z0-9\-]/g, '');
              const i = D(
                {
                  color: '#000000',
                  offsetX: 1,
                  offsetY: 1,
                  opacity: 0.15,
                  width: 5,
                },
                t
              );
              return (
                this.defs.element.querySelector(`#${e}`) ||
                  this.definition({
                    tagName: 'filter',
                    attributes: { id: e, filterUnits: i.filterUnits },
                    children: [
                      {
                        tagName: 'feDropShadow',
                        attributes: {
                          dx: i.offsetX,
                          dy: i.offsetY,
                          'flood-color': i.color,
                          'flood-opacity': Math.min(5 * i.opacity, 1),
                          stdDeviation: i.width / 2,
                        },
                      },
                    ],
                  }),
                e
              );
            }

            buildText(t) {
              new n(t).buildSVG();
            }

            getContrast(t) {
              const i = e.parse(t).rgba.map((t) => {
                const e = t / 255;
                return e <= 0.03928 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
              });
              const s = 0.2126 * i[0] + 0.7152 * i[1] + 0.0722 * i[2];
              return 1.05 / (s + 0.05) > (s + 0.05) / 0.05
                ? '#FFFFFF'
                : '#000000';
            }

            button(e, i, s, r, o = {}, a, n, h, l, d) {
              let c;
              let p;
              let u;
              const f = this.label(
                e,
                i,
                s,
                l,
                void 0,
                void 0,
                d,
                void 0,
                'button'
              );
              const m = this.styledMode;
              const x = o.states || {};
              let y = 0;
              (o = D(o)), delete o.states;
              const b = D(
                {
                  color: '#333333',
                  cursor: 'pointer',
                  fontSize: '0.8em',
                  fontWeight: 'normal',
                },
                o.style
              );
              delete o.style;
              let S = t.filterUserAttributes(o);
              return (
                f.attr(D({ padding: 8, r: 2 }, S)),
                m ||
                  ((S = D(
                    { fill: '#f7f7f7', stroke: '#cccccc', 'stroke-width': 1 },
                    S
                  )),
                  (c = (a = D(
                    S,
                    { fill: '#e6e6e6' },
                    t.filterUserAttributes(a || x.hover || {})
                  )).style),
                  delete a.style,
                  (p = (n = D(
                    S,
                    {
                      fill: '#e6e9ff',
                      style: { color: '#000000', fontWeight: 'bold' },
                    },
                    t.filterUserAttributes(n || x.select || {})
                  )).style),
                  delete n.style,
                  (u = (h = D(
                    S,
                    { style: { color: '#cccccc' } },
                    t.filterUserAttributes(h || x.disabled || {})
                  )).style),
                  delete h.style),
                v(f.element, g ? 'mouseover' : 'mouseenter', function () {
                  y !== 3 && f.setState(1);
                }),
                v(f.element, g ? 'mouseout' : 'mouseleave', function () {
                  y !== 3 && f.setState(y);
                }),
                (f.setState = function (t) {
                  if (
                    (t !== 1 && (f.state = y = t),
                    f
                      .removeClass(
                        /highcharts-button-(normal|hover|pressed|disabled)/
                      )
                      .addClass(
                        `highcharts-button-${
                          ['normal', 'hover', 'pressed', 'disabled'][t || 0]
                        }`
                      ),
                    !m)
                  ) {
                    f.attr([S, a, n, h][t || 0]);
                    const e = [b, c, p, u][t || 0];
                    L(e) && f.css(e);
                  }
                }),
                !m &&
                  (f.attr(S).css(T({ cursor: 'default' }, b)),
                  d && f.text.css({ pointerEvents: 'none' })),
                f
                  .on('touchstart', (t) => t.stopPropagation())
                  .on('click', function (t) {
                    y !== 3 && r.call(f, t);
                  })
              );
            }

            crispLine(t, e, i = 'round') {
              const s = t[0];
              const r = t[1];
              return (
                M(s[1]) &&
                  s[1] === r[1] &&
                  (s[1] = r[1] = Math[i](s[1]) - (e % 2) / 2),
                M(s[2]) &&
                  s[2] === r[2] &&
                  (s[2] = r[2] = Math[i](s[2]) + (e % 2) / 2),
                t
              );
            }

            path(t) {
              const e = this.styledMode ? {} : { fill: 'none' };
              return (
                A(t) ? (e.d = t) : L(t) && T(e, t),
                this.createElement('path').attr(e)
              );
            }

            circle(t, e, i) {
              const s = L(t) ? t : void 0 === t ? {} : { x: t, y: e, r: i };
              const r = this.createElement('circle');
              return (
                (r.xSetter = r.ySetter =
                  function (t, e, i) {
                    i.setAttribute(`c${e}`, t);
                  }),
                r.attr(s)
              );
            }

            arc(t, e, i, s, r, o) {
              let a;
              L(t)
                ? ((e = (a = t).y),
                  (i = a.r),
                  (s = a.innerR),
                  (r = a.start),
                  (o = a.end),
                  (t = a.x))
                : (a = { innerR: s, start: r, end: o });
              const n = this.symbol('arc', t, e, i, i, a);
              return (n.r = i), n;
            }

            rect(t, e, i, s, r, o) {
              const a = L(t)
                ? t
                : void 0 === t
                  ? {}
                  : {
                      x: t,
                      y: e,
                      r,
                      width: Math.max(i || 0, 0),
                      height: Math.max(s || 0, 0),
                    };
              const n = this.createElement('rect');
              return (
                this.styledMode ||
                  (void 0 !== o && ((a['stroke-width'] = o), T(a, n.crisp(a))),
                  (a.fill = 'none')),
                (n.rSetter = function (t, e, i) {
                  (n.r = t), S(i, { rx: t, ry: t });
                }),
                (n.rGetter = function () {
                  return n.r || 0;
                }),
                n.attr(a)
              );
            }

            roundedRect(t) {
              return this.symbol('roundedRect').attr(t);
            }

            setSize(t, e, i) {
              (this.width = t),
                (this.height = e),
                this.boxWrapper.animate(
                  { width: t, height: e },
                  {
                    step() {
                      this.attr({
                        viewBox: `0 0 ${this.attr('width')} ${this.attr(
                          'height'
                        )}`,
                      });
                    },
                    duration: E(i, !0) ? void 0 : 0,
                  }
                ),
                this.alignElements();
            }

            g(t) {
              const e = this.createElement('g');
              return t ? e.attr({ class: `highcharts-${t}` }) : e;
            }

            image(t, e, i, s, r, o) {
              const a = { preserveAspectRatio: 'none' };
              P(e) && (a.x = e),
                P(i) && (a.y = i),
                P(s) && (a.width = s),
                P(r) && (a.height = r);
              const n = this.createElement('image').attr(a);
              const h = function (e) {
                n.attr({ href: t }), o.call(n, e);
              };
              if (o) {
                n.attr({
                  href: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
                });
                const e = new b.Image();
                v(e, 'load', h), (e.src = t), e.complete && h({});
              } else n.attr({ href: t });
              return n;
            }

            symbol(t, e, i, s, r, o) {
              let a;
              let n;
              let h;
              let l;
              const c = this;
              const u = /^url\((.*?)\)$/;
              const g = u.test(t);
              const f = !g && (this.symbols[t] ? t : 'circle');
              const m = f && this.symbols[f];
              if (m)
                typeof e === 'number' &&
                  (n = m.call(
                    this.symbols,
                    Math.round(e || 0),
                    Math.round(i || 0),
                    s || 0,
                    r || 0,
                    o
                  )),
                  (a = this.path(n)),
                  c.styledMode || a.attr('fill', 'none'),
                  T(a, {
                    symbolName: f || void 0,
                    x: e,
                    y: i,
                    width: s,
                    height: r,
                  }),
                  o && T(a, o);
              else if (g) {
                h = t.match(u)[1];
                const s = (a = this.image(h));
                (s.imgwidth = E(o && o.width, y[h] && y[h].width)),
                  (s.imgheight = E(o && o.height, y[h] && y[h].height)),
                  (l = (t) => t.attr({ width: t.width, height: t.height })),
                  ['width', 'height'].forEach((t) => {
                    s[`${t}Setter`] = function (t, e) {
                      this[e] = t;
                      const {
                        alignByTranslate: i,
                        element: s,
                        width: r,
                        height: a,
                        imgwidth: n,
                        imgheight: h,
                      } = this;
                      const l = e === 'width' ? n : h;
                      let d = 1;
                      o && o.backgroundSize === 'within' && r && a && n && h
                        ? ((d = Math.min(r / n, a / h)),
                          S(s, {
                            width: Math.round(n * d),
                            height: Math.round(h * d),
                          }))
                        : s && l && s.setAttribute(e, l),
                        !i &&
                          n &&
                          h &&
                          this.translate(
                            ((r || 0) - n * d) / 2,
                            ((a || 0) - h * d) / 2
                          );
                    };
                  }),
                  M(e) && s.attr({ x: e, y: i }),
                  (s.isImg = !0),
                  M(s.imgwidth) && M(s.imgheight)
                    ? l(s)
                    : (s.attr({ width: 0, height: 0 }),
                      k('img', {
                        onload() {
                          const t = d[c.chartIndex];
                          this.width === 0 &&
                            (C(this, { position: 'absolute', top: '-999em' }),
                            p.body.appendChild(this)),
                            (y[h] = { width: this.width, height: this.height }),
                            (s.imgwidth = this.width),
                            (s.imgheight = this.height),
                            s.element && l(s),
                            this.parentNode &&
                              this.parentNode.removeChild(this),
                            c.imgCount--,
                            c.imgCount || !t || t.hasLoaded || t.onload();
                        },
                        src: h,
                      }),
                      this.imgCount++);
              }
              return a;
            }

            clipRect(t, e, i, s) {
              return this.rect(t, e, i, s, 0);
            }

            text(t, e, i, s) {
              const r = {};
              if (s && (this.allowHTML || !this.forExport))
                return this.html(t, e, i);
              (r.x = Math.round(e || 0)),
                i && (r.y = Math.round(i)),
                M(t) && (r.text = t);
              const o = this.createElement('text').attr(r);
              return (
                (s && (!this.forExport || this.allowHTML)) ||
                  (o.xSetter = function (t, e, i) {
                    const s = i.getElementsByTagName('tspan');
                    const r = i.getAttribute(e);
                    for (let i = 0, o; i < s.length; i++)
                      (o = s[i]).getAttribute(e) === r && o.setAttribute(e, t);
                    i.setAttribute(e, t);
                  }),
                o
              );
            }

            fontMetrics(t) {
              const e = I(r.prototype.getStyle.call(t, 'font-size') || 0);
              const i = e < 24 ? e + 3 : Math.round(1.2 * e);
              const s = Math.round(0.8 * i);
              return { h: i, b: s, f: e };
            }

            rotCorr(t, e, i) {
              let s = t;
              return (
                e && i && (s = Math.max(s * Math.cos(e * c), 4)),
                { x: (-t / 3) * Math.sin(e * c), y: s }
              );
            }

            pathToSegments(t) {
              const e = [];
              const i = [];
              const s = {
                A: 8,
                C: 7,
                H: 2,
                L: 3,
                M: 3,
                Q: 5,
                S: 5,
                T: 3,
                V: 2,
              };
              for (let r = 0; r < t.length; r++)
                O(i[0]) &&
                  P(t[r]) &&
                  i.length === s[i[0].toUpperCase()] &&
                  t.splice(r, 0, i[0].replace('M', 'L').replace('m', 'l')),
                  typeof t[r] === 'string' &&
                    (i.length && e.push(i.slice(0)), (i.length = 0)),
                  i.push(t[r]);
              return e.push(i.slice(0)), e;
            }

            label(t, e, i, s, r, a, n, h, l) {
              return new o(this, t, e, i, s, r, a, n, h, l);
            }

            alignElements() {
              this.alignedObjects.forEach((t) => t.align());
            }
          }
          return (
            T(R.prototype, {
              Element: r,
              SVG_NS: x,
              escapes: {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;',
              },
              symbols: a,
              draw: m,
            }),
            s.registerRendererType('svg', R, !0),
            R
          );
        }
      ),
      i(
        e,
        'Core/Renderer/HTML/HTMLElement.js',
        [
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/SVG/SVGElement.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s) {
          const { composed: r } = e;
          const {
            attr: o,
            css: a,
            createElement: n,
            defined: h,
            extend: l,
            pInt: d,
            pushUnique: c,
          } = s;
          function p(t, e, s) {
            const r = this.div?.style || s.style;
            i.prototype[`${e}Setter`].call(this, t, e, s), r && (r[e] = t);
          }
          const u = (t, e) => {
            if (!t.div) {
              const s = o(t.element, 'class');
              const r = t.css;
              const a = n(
                'div',
                s ? { className: s } : void 0,
                {
                  position: 'absolute',
                  left: `${t.translateX || 0}px`,
                  top: `${t.translateY || 0}px`,
                  ...t.styles,
                  display: t.display,
                  opacity: t.opacity,
                  visibility: t.visibility,
                },
                t.parentGroup?.div || e
              );
              (t.classSetter = (t, e, i) => {
                i.setAttribute('class', t), (a.className = t);
              }),
                (t.translateXSetter = t.translateYSetter =
                  (e, i) => {
                    (t[i] = e),
                      (a.style[i === 'translateX' ? 'left' : 'top'] = `${e}px`),
                      (t.doTransform = !0);
                  }),
                (t.opacitySetter = t.visibilitySetter = p),
                (t.css = (e) => (
                  r.call(t, e),
                  e.cursor && (a.style.cursor = e.cursor),
                  e.pointerEvents && (a.style.pointerEvents = e.pointerEvents),
                  t
                )),
                (t.on = function () {
                  return (
                    i.prototype.on.apply(
                      { element: a, onEvents: t.onEvents },
                      arguments
                    ),
                    t
                  );
                }),
                (t.div = a);
            }
            return t.div;
          };
          class g extends i {
            static compose(t) {
              c(r, this.compose) &&
                (t.prototype.html = function (t, e, i) {
                  return new g(this, 'span').attr({
                    text: t,
                    x: Math.round(e),
                    y: Math.round(i),
                  });
                });
            }

            constructor(t, e) {
              super(t, e),
                this.css({
                  position: 'absolute',
                  ...(t.styledMode
                    ? {}
                    : {
                        fontFamily: t.style.fontFamily,
                        fontSize: t.style.fontSize,
                      }),
                }),
                (this.element.style.whiteSpace = 'nowrap');
            }

            getSpanCorrection(t, e, i) {
              (this.xCorr = -t * i), (this.yCorr = -e);
            }

            css(t) {
              let e;
              const { element: i } = this;
              const s = i.tagName === 'SPAN' && t && 'width' in t;
              const r = s && t.width;
              return (
                s &&
                  (delete t.width, (this.textWidth = d(r) || void 0), (e = !0)),
                t?.textOverflow === 'ellipsis' &&
                  ((t.whiteSpace = 'nowrap'), (t.overflow = 'hidden')),
                l(this.styles, t),
                a(i, t),
                e && this.updateTransform(),
                this
              );
            }

            htmlGetBBox() {
              const { element: t } = this;
              return {
                x: t.offsetLeft,
                y: t.offsetTop,
                width: t.offsetWidth,
                height: t.offsetHeight,
              };
            }

            updateTransform() {
              if (!this.added) {
                this.alignOnAdd = !0;
                return;
              }
              const {
                element: t,
                renderer: e,
                rotation: i,
                rotationOriginX: s,
                rotationOriginY: r,
                styles: o,
                textAlign: n = 'left',
                textWidth: l,
                translateX: d = 0,
                translateY: c = 0,
                x: p = 0,
                y: u = 0,
              } = this;
              const g = o.whiteSpace;
              if (
                (a(t, { marginLeft: `${d}px`, marginTop: `${c}px` }),
                t.tagName === 'SPAN')
              ) {
                const o = [i, n, t.innerHTML, l, this.textAlign].join(',');
                const d = -(this.parentGroup?.padding * 1) || 0;
                let c;
                let f = !1;
                if (l !== this.oldTextWidth) {
                  const e = this.textPxLength
                    ? this.textPxLength
                    : (a(t, { width: '', whiteSpace: g || 'nowrap' }),
                      t.offsetWidth);
                  const s = l || 0;
                  (s > this.oldTextWidth || e > s) &&
                    (/[ \-]/.test(t.textContent || t.innerText) ||
                      t.style.textOverflow === 'ellipsis') &&
                    (a(t, {
                      width: e > s || i ? `${l}px` : 'auto',
                      display: 'block',
                      whiteSpace: g || 'normal',
                    }),
                    (this.oldTextWidth = l),
                    (f = !0));
                }
                (this.hasBoxWidthChanged = f),
                  o !== this.cTT &&
                    ((c = e.fontMetrics(t).b),
                    h(i) &&
                      (i !== (this.oldRotation || 0) || n !== this.oldAlign) &&
                      this.setSpanRotation(i, d, d),
                    this.getSpanCorrection(
                      (!h(i) && this.textPxLength) || t.offsetWidth,
                      c,
                      { left: 0, center: 0.5, right: 1 }[n]
                    ));
                const { xCorr: m = 0, yCorr: x = 0 } = this;
                const y = (s ?? p) - m - p - d;
                const b = (r ?? u) - x - u - d;
                a(t, {
                  left: `${p + m}px`,
                  top: `${u + x}px`,
                  transformOrigin: `${y}px ${b}px`,
                }),
                  (this.cTT = o),
                  (this.oldRotation = i),
                  (this.oldAlign = n);
              }
            }

            setSpanRotation(t, e, i) {
              a(this.element, {
                transform: `rotate(${t}deg)`,
                transformOrigin: `${e}% ${i}px`,
              });
            }

            add(t) {
              let e;
              const i = this.renderer.box.parentNode;
              const s = [];
              if (((this.parentGroup = t), t && !(e = t.div))) {
                let r = t;
                for (; r; ) s.push(r), (r = r.parentGroup);
                for (const t of s.reverse()) e = u(t, i);
              }
              return (
                (e || i).appendChild(this.element),
                (this.added = !0),
                this.alignOnAdd && this.updateTransform(),
                this
              );
            }

            textSetter(e) {
              e !== this.textStr &&
                (delete this.bBox,
                delete this.oldTextWidth,
                t.setElementHTML(this.element, e ?? ''),
                (this.textStr = e),
                (this.doTransform = !0));
            }

            alignSetter(t) {
              (this.alignValue = this.textAlign = t), (this.doTransform = !0);
            }

            xSetter(t, e) {
              (this[e] = t), (this.doTransform = !0);
            }
          }
          const f = g.prototype;
          return (
            (f.visibilitySetter = f.opacitySetter = p),
            (f.ySetter =
              f.rotationSetter =
              f.rotationOriginXSetter =
              f.rotationOriginYSetter =
                f.xSetter),
            g
          );
        }
      ),
      i(e, 'Core/Axis/AxisDefaults.js', [], function () {
        let t;
        let e;
        return (
          ((e = t || (t = {})).xAxis = {
            alignTicks: !0,
            allowDecimals: void 0,
            panningEnabled: !0,
            zIndex: 2,
            zoomEnabled: !0,
            dateTimeLabelFormats: {
              millisecond: { main: '%H:%M:%S.%L', range: !1 },
              second: { main: '%H:%M:%S', range: !1 },
              minute: { main: '%H:%M', range: !1 },
              hour: { main: '%H:%M', range: !1 },
              day: { main: '%e %b' },
              week: { main: '%e %b' },
              month: { main: "%b '%y" },
              year: { main: '%Y' },
            },
            endOnTick: !1,
            gridLineDashStyle: 'Solid',
            gridZIndex: 1,
            labels: {
              autoRotationLimit: 80,
              distance: 15,
              enabled: !0,
              indentation: 10,
              overflow: 'justify',
              padding: 5,
              reserveSpace: void 0,
              rotation: void 0,
              staggerLines: 0,
              step: 0,
              useHTML: !1,
              zIndex: 7,
              style: { color: '#333333', cursor: 'default', fontSize: '0.8em' },
            },
            maxPadding: 0.01,
            minorGridLineDashStyle: 'Solid',
            minorTickLength: 2,
            minorTickPosition: 'outside',
            minorTicksPerMajor: 5,
            minPadding: 0.01,
            offset: void 0,
            reversed: void 0,
            reversedStacks: !1,
            showEmpty: !0,
            showFirstLabel: !0,
            showLastLabel: !0,
            startOfWeek: 1,
            startOnTick: !1,
            tickLength: 10,
            tickPixelInterval: 100,
            tickmarkPlacement: 'between',
            tickPosition: 'outside',
            title: {
              align: 'middle',
              useHTML: !1,
              x: 0,
              y: 0,
              style: { color: '#666666', fontSize: '0.8em' },
            },
            type: 'linear',
            uniqueNames: !0,
            visible: !0,
            minorGridLineColor: '#f2f2f2',
            minorGridLineWidth: 1,
            minorTickColor: '#999999',
            lineColor: '#333333',
            lineWidth: 1,
            gridLineColor: '#e6e6e6',
            gridLineWidth: void 0,
            tickColor: '#333333',
          }),
          (e.yAxis = {
            reversedStacks: !0,
            endOnTick: !0,
            maxPadding: 0.05,
            minPadding: 0.05,
            tickPixelInterval: 72,
            showLastLabel: !0,
            labels: { x: void 0 },
            startOnTick: !0,
            title: { text: 'Values' },
            stackLabels: {
              animation: {},
              allowOverlap: !1,
              enabled: !1,
              crop: !0,
              overflow: 'justify',
              formatter() {
                const { numberFormatter: t } = this.axis.chart;
                return t(this.total || 0, -1);
              },
              style: {
                color: '#000000',
                fontSize: '0.7em',
                fontWeight: 'bold',
                textOutline: '1px contrast',
              },
            },
            gridLineWidth: 1,
            lineWidth: 0,
          }),
          t
        );
      }),
      i(e, 'Core/Foundation.js', [e['Core/Utilities.js']], function (t) {
        let e;
        const { addEvent: i, isFunction: s, objectEach: r, removeEvent: o } = t;
        return (
          ((e || (e = {})).registerEventOptions = function (t, e) {
            (t.eventOptions = t.eventOptions || {}),
              r(e.events, function (e, r) {
                t.eventOptions[r] !== e &&
                  (t.eventOptions[r] &&
                    (o(t, r, t.eventOptions[r]), delete t.eventOptions[r]),
                  s(e) && ((t.eventOptions[r] = e), i(t, r, e, { order: 0 })));
              });
          }),
          e
        );
      }),
      i(
        e,
        'Core/Axis/Tick.js',
        [e['Core/Templating.js'], e['Core/Globals.js'], e['Core/Utilities.js']],
        function (t, e, i) {
          const { deg2rad: s } = e;
          const {
            clamp: r,
            correctFloat: o,
            defined: a,
            destroyObjectProperties: n,
            extend: h,
            fireEvent: l,
            isNumber: d,
            merge: c,
            objectEach: p,
            pick: u,
          } = i;
          return class {
            constructor(t, e, i, s, r) {
              (this.isNew = !0),
                (this.isNewLabel = !0),
                (this.axis = t),
                (this.pos = e),
                (this.type = i || ''),
                (this.parameters = r || {}),
                (this.tickmarkOffset = this.parameters.tickmarkOffset),
                (this.options = this.parameters.options),
                l(this, 'init'),
                i || s || this.addLabel();
            }

            addLabel() {
              const e = this;
              const i = e.axis;
              const s = i.options;
              const r = i.chart;
              const n = i.categories;
              const c = i.logarithmic;
              const p = i.names;
              const g = e.pos;
              const f = u(e.options && e.options.labels, s.labels);
              const m = i.tickPositions;
              const x = g === m[0];
              const y = g === m[m.length - 1];
              const b = (!f.step || f.step === 1) && i.tickInterval === 1;
              const v = m.info;
              let S = e.label;
              let k;
              let C;
              let M;
              let w = this.parameters.category || (n ? u(n[g], p[g], g) : g);
              c && d(w) && (w = o(c.lin2log(w))),
                i.dateTime &&
                  (v
                    ? (k = (C = r.time.resolveDTLFormat(
                        s.dateTimeLabelFormats[
                          (!s.grid && v.higherRanks[g]) || v.unitName
                        ]
                      )).main)
                    : d(w) &&
                      (k = i.dateTime.getXDateFormat(
                        w,
                        s.dateTimeLabelFormats || {}
                      ))),
                (e.isFirst = x),
                (e.isLast = y);
              const T = {
                axis: i,
                chart: r,
                dateTimeLabelFormat: k,
                isFirst: x,
                isLast: y,
                pos: g,
                tick: e,
                tickPositionInfo: v,
                value: w,
              };
              l(this, 'labelFormat', T);
              const A = (e) =>
                f.formatter
                  ? f.formatter.call(e, e)
                  : f.format
                    ? ((e.text = i.defaultLabelFormatter.call(e)),
                      t.format(f.format, e, r))
                    : i.defaultLabelFormatter.call(e);
              const P = A.call(T, T);
              const L = C && C.list;
              L
                ? (e.shortenLabel = function () {
                    for (M = 0; M < L.length; M++)
                      if (
                        (h(T, { dateTimeLabelFormat: L[M] }),
                        S.attr({ text: A.call(T, T) }),
                        S.getBBox().width < i.getSlotWidth(e) - 2 * f.padding)
                      )
                        return;
                    S.attr({ text: '' });
                  })
                : (e.shortenLabel = void 0),
                b && i._addedPlotLB && e.moveLabel(P, f),
                a(S) || e.movedLabel
                  ? S &&
                    S.textStr !== P &&
                    !b &&
                    (!S.textWidth ||
                      f.style.width ||
                      S.styles.width ||
                      S.css({ width: null }),
                    S.attr({ text: P }),
                    (S.textPxLength = S.getBBox().width))
                  : ((e.label = S = e.createLabel(P, f)), (e.rotation = 0));
            }

            createLabel(t, e, i) {
              const s = this.axis;
              const r = s.chart;
              const o =
                a(t) && e.enabled
                  ? r.renderer.text(t, i?.x, i?.y, e.useHTML).add(s.labelGroup)
                  : void 0;
              return (
                o &&
                  (r.styledMode || o.css(c(e.style)),
                  (o.textPxLength = o.getBBox().width)),
                o
              );
            }

            destroy() {
              n(this, this.axis);
            }

            getPosition(t, e, i, s) {
              const a = this.axis;
              const n = a.chart;
              const h = (s && n.oldChartHeight) || n.chartHeight;
              const d = {
                x: t
                  ? o(a.translate(e + i, void 0, void 0, s) + a.transB)
                  : a.left +
                    a.offset +
                    (a.opposite
                      ? ((s && n.oldChartWidth) || n.chartWidth) -
                        a.right -
                        a.left
                      : 0),
                y: t
                  ? h - a.bottom + a.offset - (a.opposite ? a.height : 0)
                  : o(h - a.translate(e + i, void 0, void 0, s) - a.transB),
              };
              return (
                (d.y = r(d.y, -1e5, 1e5)),
                l(this, 'afterGetPosition', { pos: d }),
                d
              );
            }

            getLabelPosition(t, e, i, r, o, n, h, d) {
              let c;
              let p;
              const g = this.axis;
              const f = g.transA;
              const m =
                g.isLinked && g.linkedParent
                  ? g.linkedParent.reversed
                  : g.reversed;
              const x = g.staggerLines;
              const y = g.tickRotCorr || { x: 0, y: 0 };
              const b =
                r || g.reserveSpaceDefault
                  ? 0
                  : -g.labelOffset * (g.labelAlign === 'center' ? 0.5 : 1);
              const v = o.distance;
              const S = {};
              return (
                (c =
                  g.side === 0
                    ? i.rotation
                      ? -v
                      : -i.getBBox().height
                    : g.side === 2
                      ? y.y + v
                      : Math.cos(i.rotation * s) *
                        (y.y - i.getBBox(!1, 0).height / 2)),
                a(o.y) && (c = g.side === 0 && g.horiz ? o.y + c : o.y),
                (t =
                  t +
                  u(o.x, [0, 1, 0, -1][g.side] * v) +
                  b +
                  y.x -
                  (n && r ? n * f * (m ? -1 : 1) : 0)),
                (e = e + c - (n && !r ? n * f * (m ? 1 : -1) : 0)),
                x &&
                  ((p = (h / (d || 1)) % x),
                  g.opposite && (p = x - p - 1),
                  (e += (g.labelOffset / x) * p)),
                (S.x = t),
                (S.y = Math.round(e)),
                l(this, 'afterGetLabelPosition', {
                  pos: S,
                  tickmarkOffset: n,
                  index: h,
                }),
                S
              );
            }

            getLabelSize() {
              return this.label
                ? this.label.getBBox()[this.axis.horiz ? 'height' : 'width']
                : 0;
            }

            getMarkPath(t, e, i, s, r, o) {
              return o.crispLine(
                [
                  ['M', t, e],
                  ['L', t + (r ? 0 : -i), e + (r ? i : 0)],
                ],
                s
              );
            }

            handleOverflow(t) {
              const e = this.axis;
              const i = e.options.labels;
              const r = t.x;
              const o = e.chart.chartWidth;
              const a = e.chart.spacing;
              const n = u(e.labelLeft, Math.min(e.pos, a[3]));
              const h = u(
                e.labelRight,
                Math.max(e.isRadial ? 0 : e.pos + e.len, o - a[1])
              );
              const l = this.label;
              const d = this.rotation;
              const c = { left: 0, center: 0.5, right: 1 }[
                e.labelAlign || l.attr('align')
              ];
              const p = l.getBBox().width;
              const g = e.getSlotWidth(this);
              const f = {};
              let m = g;
              let x = 1;
              let y;
              let b;
              let v;
              d || i.overflow !== 'justify'
                ? d < 0 && r - c * p < n
                  ? (v = Math.round(r / Math.cos(d * s) - n))
                  : d > 0 &&
                    r + c * p > h &&
                    (v = Math.round((o - r) / Math.cos(d * s)))
                : ((y = r - c * p),
                  (b = r + (1 - c) * p),
                  y < n
                    ? (m = t.x + m * (1 - c) - n)
                    : b > h && ((m = h - t.x + m * c), (x = -1)),
                  (m = Math.min(g, m)) < g &&
                    e.labelAlign === 'center' &&
                    (t.x += x * (g - m - c * (g - Math.min(p, m)))),
                  (p > m || (e.autoRotation && (l.styles || {}).width)) &&
                    (v = m)),
                v &&
                  (this.shortenLabel
                    ? this.shortenLabel()
                    : ((f.width = `${Math.floor(v)}px`),
                      (i.style || {}).textOverflow ||
                        (f.textOverflow = 'ellipsis'),
                      l.css(f)));
            }

            moveLabel(t, e) {
              const i = this;
              const s = i.label;
              const r = i.axis;
              let o = !1;
              let a;
              s && s.textStr === t
                ? ((i.movedLabel = s), (o = !0), delete i.label)
                : p(r.ticks, function (e) {
                    o ||
                      e.isNew ||
                      e === i ||
                      !e.label ||
                      e.label.textStr !== t ||
                      ((i.movedLabel = e.label),
                      (o = !0),
                      (e.labelPos = i.movedLabel.xy),
                      delete e.label);
                  }),
                !o &&
                  (i.labelPos || s) &&
                  ((a = i.labelPos || s.xy),
                  (i.movedLabel = i.createLabel(t, e, a)),
                  i.movedLabel && i.movedLabel.attr({ opacity: 0 }));
            }

            render(t, e, i) {
              const s = this.axis;
              const r = s.horiz;
              const a = this.pos;
              const n = u(this.tickmarkOffset, s.tickmarkOffset);
              const h = this.getPosition(r, a, n, e);
              const d = h.x;
              const c = h.y;
              const p = s.pos;
              const g = p + s.len;
              const f = (r && d === g) || (!r && c === p) ? -1 : 1;
              const m = r ? d : c;
              !s.chart.polar && this.isNew && (o(m) < p || m > g) && (i = 0);
              const x = u(i, this.label && this.label.newOpacity, 1);
              (i = u(i, 1)),
                (this.isActive = !0),
                this.renderGridLine(e, i, f),
                this.renderMark(h, i, f),
                this.renderLabel(h, e, x, t),
                (this.isNew = !1),
                l(this, 'afterRender');
            }

            renderGridLine(t, e, i) {
              const s = this.axis;
              const r = s.options;
              const o = {};
              const a = this.pos;
              const n = this.type;
              const h = u(this.tickmarkOffset, s.tickmarkOffset);
              const l = s.chart.renderer;
              let d = this.gridLine;
              let c;
              let p = r.gridLineWidth;
              let g = r.gridLineColor;
              let f = r.gridLineDashStyle;
              this.type === 'minor' &&
                ((p = r.minorGridLineWidth),
                (g = r.minorGridLineColor),
                (f = r.minorGridLineDashStyle)),
                d ||
                  (s.chart.styledMode ||
                    ((o.stroke = g),
                    (o['stroke-width'] = p || 0),
                    (o.dashstyle = f)),
                  n || (o.zIndex = 1),
                  t && (e = 0),
                  (this.gridLine = d =
                    l
                      .path()
                      .attr(o)
                      .addClass(`highcharts-${n ? `${n}-` : ''}grid-line`)
                      .add(s.gridGroup))),
                d &&
                  (c = s.getPlotLinePath({
                    value: a + h,
                    lineWidth: d.strokeWidth() * i,
                    force: 'pass',
                    old: t,
                    acrossPanes: !1,
                  })) &&
                  d[t || this.isNew ? 'attr' : 'animate']({ d: c, opacity: e });
            }

            renderMark(t, e, i) {
              const s = this.axis;
              const r = s.options;
              const o = s.chart.renderer;
              const a = this.type;
              const n = s.tickSize(a ? `${a}Tick` : 'tick');
              const h = t.x;
              const l = t.y;
              const d = u(
                r[a !== 'minor' ? 'tickWidth' : 'minorTickWidth'],
                !a && s.isXAxis ? 1 : 0
              );
              const c = r[a !== 'minor' ? 'tickColor' : 'minorTickColor'];
              let p = this.mark;
              const g = !p;
              n &&
                (s.opposite && (n[0] = -n[0]),
                p ||
                  ((this.mark = p =
                    o
                      .path()
                      .addClass(`highcharts-${a ? `${a}-` : ''}tick`)
                      .add(s.axisGroup)),
                  s.chart.styledMode ||
                    p.attr({ stroke: c, 'stroke-width': d })),
                p[g ? 'attr' : 'animate']({
                  d: this.getMarkPath(
                    h,
                    l,
                    n[0],
                    p.strokeWidth() * i,
                    s.horiz,
                    o
                  ),
                  opacity: e,
                }));
            }

            renderLabel(t, e, i, s) {
              const r = this.axis;
              const o = r.horiz;
              const a = r.options;
              const n = this.label;
              const h = a.labels;
              const l = h.step;
              const c = u(this.tickmarkOffset, r.tickmarkOffset);
              const p = t.x;
              const g = t.y;
              let f = !0;
              n &&
                d(p) &&
                ((n.xy = t = this.getLabelPosition(p, g, n, o, h, c, s, l)),
                (!this.isFirst || this.isLast || a.showFirstLabel) &&
                (!this.isLast || this.isFirst || a.showLastLabel)
                  ? !o ||
                    h.step ||
                    h.rotation ||
                    e ||
                    i === 0 ||
                    this.handleOverflow(t)
                  : (f = !1),
                l && s % l && (f = !1),
                f && d(t.y)
                  ? ((t.opacity = i),
                    n[this.isNewLabel ? 'attr' : 'animate'](t).show(!0),
                    (this.isNewLabel = !1))
                  : (n.hide(), (this.isNewLabel = !0)));
            }

            replaceMovedLabel() {
              const t = this.label;
              const e = this.axis;
              t &&
                !this.isNew &&
                (t.animate({ opacity: 0 }, void 0, t.destroy),
                delete this.label),
                (e.isDirty = !0),
                (this.label = this.movedLabel),
                delete this.movedLabel;
            }
          };
        }
      ),
      i(
        e,
        'Core/Axis/Axis.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Axis/AxisDefaults.js'],
          e['Core/Color/Color.js'],
          e['Core/Defaults.js'],
          e['Core/Foundation.js'],
          e['Core/Globals.js'],
          e['Core/Axis/Tick.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o, a, n) {
          const { animObject: h } = t;
          const { xAxis: l, yAxis: d } = e;
          const { defaultOptions: c } = s;
          const { registerEventOptions: p } = r;
          const { deg2rad: u } = o;
          const {
            arrayMax: g,
            arrayMin: f,
            clamp: m,
            correctFloat: x,
            defined: y,
            destroyObjectProperties: b,
            erase: v,
            error: S,
            extend: k,
            fireEvent: C,
            getClosestDistance: M,
            insertItem: w,
            isArray: T,
            isNumber: A,
            isString: P,
            merge: L,
            normalizeTickInterval: O,
            objectEach: D,
            pick: E,
            relativeLength: I,
            removeEvent: j,
            splat: B,
            syncTimeout: R,
          } = n;
          const z = (t, e) =>
            O(
              e,
              void 0,
              void 0,
              E(t.options.allowDecimals, e < 0.5 || void 0 !== t.tickAmount),
              !!t.tickAmount
            );
          k(c, { xAxis: l, yAxis: L(l, d) });
          class N {
            constructor(t, e, i) {
              this.init(t, e, i);
            }

            init(t, e, i = this.coll) {
              const s = i === 'xAxis';
              const r = this.isZAxis || (t.inverted ? !s : s);
              (this.chart = t),
                (this.horiz = r),
                (this.isXAxis = s),
                (this.coll = i),
                C(this, 'init', { userOptions: e }),
                (this.opposite = E(e.opposite, this.opposite)),
                (this.side = E(
                  e.side,
                  this.side,
                  r ? (this.opposite ? 0 : 2) : this.opposite ? 1 : 3
                )),
                this.setOptions(e);
              const o = this.options;
              const a = o.labels;
              const n = o.type;
              (this.userOptions = e),
                (this.minPixelPadding = 0),
                (this.reversed = E(o.reversed, this.reversed)),
                (this.visible = o.visible),
                (this.zoomEnabled = o.zoomEnabled),
                (this.hasNames = n === 'category' || !0 === o.categories),
                (this.categories =
                  (T(o.categories) && o.categories) ||
                  (this.hasNames ? [] : void 0)),
                this.names || ((this.names = []), (this.names.keys = {})),
                (this.plotLinesAndBandsGroups = {}),
                (this.positiveValuesOnly = !!this.logarithmic),
                (this.isLinked = y(o.linkedTo)),
                (this.ticks = {}),
                (this.labelEdge = []),
                (this.minorTicks = {}),
                (this.plotLinesAndBands = []),
                (this.alternateBands = {}),
                (this.len = 0),
                (this.minRange = this.userMinRange = o.minRange || o.maxZoom),
                (this.range = o.range),
                (this.offset = o.offset || 0),
                (this.max = void 0),
                (this.min = void 0);
              const h = E(
                o.crosshair,
                B(t.options.tooltip.crosshairs)[s ? 0 : 1]
              );
              (this.crosshair = !0 === h ? {} : h),
                t.axes.indexOf(this) === -1 &&
                  (s
                    ? t.axes.splice(t.xAxis.length, 0, this)
                    : t.axes.push(this),
                  w(this, t[this.coll])),
                t.orderItems(this.coll),
                (this.series = this.series || []),
                t.inverted &&
                  !this.isZAxis &&
                  s &&
                  !y(this.reversed) &&
                  (this.reversed = !0),
                (this.labelRotation = A(a.rotation) ? a.rotation : void 0),
                p(this, o),
                C(this, 'afterInit');
            }

            setOptions(t) {
              const e = this.horiz
                ? { labels: { autoRotation: [-45] }, margin: 15 }
                : { title: { rotation: 90 * this.side } };
              (this.options = L(e, c[this.coll], t)),
                C(this, 'afterSetOptions', { userOptions: t });
            }

            defaultLabelFormatter() {
              const t = this.axis;
              const { numberFormatter: e } = this.chart;
              const i = A(this.value) ? this.value : NaN;
              const s = t.chart.time;
              const r = t.categories;
              const o = this.dateTimeLabelFormat;
              const a = c.lang;
              const n = a.numericSymbols;
              const h = a.numericSymbolMagnitude || 1e3;
              const l = t.logarithmic ? Math.abs(i) : t.tickInterval;
              let d = n && n.length;
              let p;
              let u;
              if (r) u = `${this.value}`;
              else if (o) u = s.dateFormat(o, i);
              else if (d && n && l >= 1e3)
                for (; d-- && void 0 === u; )
                  l >= (p = h ** (d + 1)) &&
                    (10 * i) % p == 0 &&
                    n[d] !== null &&
                    i !== 0 &&
                    (u = e(i / p, -1) + n[d]);
              return (
                void 0 === u &&
                  (u = Math.abs(i) >= 1e4 ? e(i, -1) : e(i, -1, void 0, '')),
                u
              );
            }

            getSeriesExtremes() {
              let t;
              const e = this;
              C(this, 'getSeriesExtremes', null, function () {
                (e.hasVisibleSeries = !1),
                  (e.dataMin = e.dataMax = e.threshold = void 0),
                  (e.softThreshold = !e.isXAxis),
                  e.series.forEach((i) => {
                    if (i.reserveSpace()) {
                      const s = i.options;
                      let r;
                      let o = s.threshold;
                      let a;
                      let n;
                      if (
                        ((e.hasVisibleSeries = !0),
                        e.positiveValuesOnly && (o || 0) <= 0 && (o = void 0),
                        e.isXAxis)
                      )
                        (r = i.xData) &&
                          r.length &&
                          ((r = e.logarithmic ? r.filter((t) => t > 0) : r),
                          (a = (t = i.getXExtremes(r)).min),
                          (n = t.max),
                          A(a) ||
                            a instanceof Date ||
                            ((r = r.filter(A)),
                            (a = (t = i.getXExtremes(r)).min),
                            (n = t.max)),
                          r.length &&
                            ((e.dataMin = Math.min(E(e.dataMin, a), a)),
                            (e.dataMax = Math.max(E(e.dataMax, n), n))));
                      else {
                        const t = i.applyExtremes();
                        A(t.dataMin) &&
                          ((a = t.dataMin),
                          (e.dataMin = Math.min(E(e.dataMin, a), a))),
                          A(t.dataMax) &&
                            ((n = t.dataMax),
                            (e.dataMax = Math.max(E(e.dataMax, n), n))),
                          y(o) && (e.threshold = o),
                          (!s.softThreshold || e.positiveValuesOnly) &&
                            (e.softThreshold = !1);
                      }
                    }
                  });
              }),
                C(this, 'afterGetSeriesExtremes');
            }

            translate(t, e, i, s, r, o) {
              const a = this.linkedParent || this;
              const n = s && a.old ? a.old.min : a.min;
              if (!A(n)) return NaN;
              const h = a.minPixelPadding;
              const l =
                (a.isOrdinal ||
                  a.brokenAxis?.hasBreaks ||
                  (a.logarithmic && r)) &&
                a.lin2val;
              let d = 1;
              let c = 0;
              let p = s && a.old ? a.old.transA : a.transA;
              let u = 0;
              if (
                (p || (p = a.transA),
                i && ((d *= -1), (c = a.len)),
                a.reversed && ((d *= -1), (c -= d * (a.sector || a.len))),
                e)
              )
                (u = (t = t * d + c - h) / p + n), l && (u = a.lin2val(u));
              else {
                l && (t = a.val2lin(t));
                const e = d * (t - n) * p;
                u = (a.isRadial ? e : x(e)) + c + d * h + (A(o) ? p * o : 0);
              }
              return u;
            }

            toPixels(t, e) {
              return (
                this.translate(t, !1, !this.horiz, void 0, !0) +
                (e ? 0 : this.pos)
              );
            }

            toValue(t, e) {
              return this.translate(
                t - (e ? 0 : this.pos),
                !0,
                !this.horiz,
                void 0,
                !0
              );
            }

            getPlotLinePath(t) {
              const e = this;
              const i = e.chart;
              const s = e.left;
              const r = e.top;
              const o = t.old;
              const a = t.value;
              const n = t.lineWidth;
              const h = (o && i.oldChartHeight) || i.chartHeight;
              const l = (o && i.oldChartWidth) || i.chartWidth;
              const d = e.transB;
              let c = t.translatedValue;
              let p = t.force;
              let u;
              let g;
              let f;
              let x;
              let y;
              function b(t, e, i) {
                return (
                  p !== 'pass' &&
                    (t < e || t > i) &&
                    (p ? (t = m(t, e, i)) : (y = !0)),
                  t
                );
              }
              const v = {
                value: a,
                lineWidth: n,
                old: o,
                force: p,
                acrossPanes: t.acrossPanes,
                translatedValue: c,
              };
              return (
                C(this, 'getPlotLinePath', v, function (t) {
                  (u = f =
                    Math.round(
                      (c = m(
                        (c = E(c, e.translate(a, void 0, void 0, o))),
                        -1e5,
                        1e5
                      )) + d
                    )),
                    (g = x = Math.round(h - c - d)),
                    A(c)
                      ? e.horiz
                        ? ((g = r),
                          (x = h - e.bottom + (i.scrollablePixelsY || 0)),
                          (u = f = b(u, s, s + e.width)))
                        : ((u = s),
                          (f = l - e.right + (i.scrollablePixelsX || 0)),
                          (g = x = b(g, r, r + e.height)))
                      : ((y = !0), (p = !1)),
                    (t.path =
                      y && !p
                        ? void 0
                        : i.renderer.crispLine(
                            [
                              ['M', u, g],
                              ['L', f, x],
                            ],
                            n || 1
                          ));
                }),
                v.path
              );
            }

            getLinearTickPositions(t, e, i) {
              let s;
              let r;
              let o;
              const a = x(Math.floor(e / t) * t);
              const n = x(Math.ceil(i / t) * t);
              const h = [];
              if ((x(a + t) === a && (o = 20), this.single)) return [e];
              for (s = a; s <= n && (h.push(s), (s = x(s + t, o)) !== r); )
                r = s;
              return h;
            }

            getMinorTickInterval() {
              const { minorTicks: t, minorTickInterval: e } = this.options;
              return !0 === t ? E(e, 'auto') : !1 !== t ? e : void 0;
            }

            getMinorTickPositions() {
              const t = this.options;
              const e = this.tickPositions;
              const i = this.minorTickInterval;
              const s = this.pointRangePadding || 0;
              const r = (this.min || 0) - s;
              const o = (this.max || 0) + s;
              const a = o - r;
              let n = [];
              let h;
              if (a && a / i < this.len / 3) {
                const s = this.logarithmic;
                if (s)
                  this.paddedTicks.forEach(function (t, e, r) {
                    e &&
                      n.push.apply(
                        n,
                        s.getLogTickPositions(i, r[e - 1], r[e], !0)
                      );
                  });
                else if (
                  this.dateTime &&
                  this.getMinorTickInterval() === 'auto'
                )
                  n = n.concat(
                    this.getTimeTicks(
                      this.dateTime.normalizeTimeTickInterval(i),
                      r,
                      o,
                      t.startOfWeek
                    )
                  );
                else
                  for (h = r + ((e[0] - r) % i); h <= o && h !== n[0]; h += i)
                    n.push(h);
              }
              return n.length !== 0 && this.trimTicks(n), n;
            }

            adjustForMinRange() {
              const t = this.options;
              const e = this.logarithmic;
              let { max: i, min: s, minRange: r } = this;
              let o;
              let a;
              let n;
              let h;
              this.isXAxis &&
                void 0 === r &&
                !e &&
                (r =
                  y(t.min) || y(t.max) || y(t.floor) || y(t.ceiling)
                    ? null
                    : Math.min(
                        5 *
                          (M(
                            this.series.map(
                              (t) =>
                                (t.xIncrement
                                  ? t.xData?.slice(0, 2)
                                  : t.xData) || []
                            )
                          ) || 0),
                        this.dataMax - this.dataMin
                      )),
                A(i) &&
                  A(s) &&
                  A(r) &&
                  i - s < r &&
                  ((a = this.dataMax - this.dataMin >= r),
                  (o = (r - i + s) / 2),
                  (n = [s - o, E(t.min, s - o)]),
                  a && (n[2] = e ? e.log2lin(this.dataMin) : this.dataMin),
                  (h = [(s = g(n)) + r, E(t.max, s + r)]),
                  a && (h[2] = e ? e.log2lin(this.dataMax) : this.dataMax),
                  (i = f(h)) - s < r &&
                    ((n[0] = i - r), (n[1] = E(t.min, i - r)), (s = g(n)))),
                (this.minRange = r),
                (this.min = s),
                (this.max = i);
            }

            getClosest() {
              let t;
              let e;
              if (this.categories) e = 1;
              else {
                const i = [];
                this.series.forEach(function (t) {
                  const s = t.closestPointRange;
                  t.xData?.length === 1
                    ? i.push(t.xData[0])
                    : !t.noSharedTooltip &&
                      y(s) &&
                      t.reserveSpace() &&
                      (e = y(e) ? Math.min(e, s) : s);
                }),
                  i.length && (i.sort((t, e) => t - e), (t = M([i])));
              }
              return t && e ? Math.min(t, e) : t || e;
            }

            nameToX(t) {
              const e = T(this.options.categories);
              const i = e ? this.categories : this.names;
              let s = t.options.x;
              let r;
              return (
                (t.series.requireSorting = !1),
                y(s) ||
                  (s =
                    this.options.uniqueNames && i
                      ? e
                        ? i.indexOf(t.name)
                        : E(i.keys[t.name], -1)
                      : t.series.autoIncrement()),
                s === -1 ? !e && i && (r = i.length) : (r = s),
                void 0 !== r
                  ? ((this.names[r] = t.name), (this.names.keys[t.name] = r))
                  : t.x && (r = t.x),
                r
              );
            }

            updateNames() {
              const t = this;
              const e = this.names;
              e.length > 0 &&
                (Object.keys(e.keys).forEach(function (t) {
                  delete e.keys[t];
                }),
                (e.length = 0),
                (this.minRange = this.userMinRange),
                (this.series || []).forEach((e) => {
                  (e.xIncrement = null),
                    (!e.points || e.isDirtyData) &&
                      ((t.max = Math.max(t.max, e.xData.length - 1)),
                      e.processData(),
                      e.generatePoints()),
                    e.data.forEach(function (i, s) {
                      let r;
                      i?.options &&
                        void 0 !== i.name &&
                        void 0 !== (r = t.nameToX(i)) &&
                        r !== i.x &&
                        ((i.x = r), (e.xData[s] = r));
                    });
                }));
            }

            setAxisTranslation() {
              const t = this;
              const e = t.max - t.min;
              const i = t.linkedParent;
              const s = !!t.categories;
              const r = t.isXAxis;
              let o = t.axisPointRange || 0;
              let a;
              let n = 0;
              let h = 0;
              let l;
              let d = t.transA;
              (r || s || o) &&
                ((a = t.getClosest()),
                i
                  ? ((n = i.minPointOffset), (h = i.pointRangePadding))
                  : t.series.forEach(function (e) {
                      const i = s
                        ? 1
                        : r
                          ? E(e.options.pointRange, a, 0)
                          : t.axisPointRange || 0;
                      const l = e.options.pointPlacement;
                      if (((o = Math.max(o, i)), !t.single || s)) {
                        const t = e.is('xrange') ? !r : r;
                        (n = Math.max(n, t && P(l) ? 0 : i / 2)),
                          (h = Math.max(h, t && l === 'on' ? 0 : i));
                      }
                    }),
                (l =
                  t.ordinal && t.ordinal.slope && a ? t.ordinal.slope / a : 1),
                (t.minPointOffset = n *= l),
                (t.pointRangePadding = h *= l),
                (t.pointRange = Math.min(o, t.single && s ? 1 : e)),
                r && a && (t.closestPointRange = a)),
                (t.translationSlope =
                  t.transA =
                  d =
                    t.staticScale || t.len / (e + h || 1)),
                (t.transB = t.horiz ? t.left : t.bottom),
                (t.minPixelPadding = d * n),
                C(this, 'afterSetAxisTranslation');
            }

            minFromRange() {
              const { max: t, min: e } = this;
              return (A(t) && A(e) && t - e) || void 0;
            }

            setTickInterval(t) {
              const {
                categories: e,
                chart: i,
                dataMax: s,
                dataMin: r,
                dateTime: o,
                isXAxis: a,
                logarithmic: n,
                options: h,
                softThreshold: l,
              } = this;
              const d = A(this.threshold) ? this.threshold : void 0;
              const c = this.minRange || 0;
              const {
                ceiling: p,
                floor: u,
                linkedTo: g,
                softMax: f,
                softMin: m,
              } = h;
              const b = A(g) && i[this.coll]?.[g];
              const v = h.tickPixelInterval;
              let k = h.maxPadding;
              let M = h.minPadding;
              let w = 0;
              let T;
              let P =
                A(h.tickInterval) && h.tickInterval >= 0
                  ? h.tickInterval
                  : void 0;
              let L;
              let O;
              let D;
              let I;
              if (
                (o || e || b || this.getTickAmount(),
                (D = E(this.userMin, h.min)),
                (I = E(this.userMax, h.max)),
                b
                  ? ((this.linkedParent = b),
                    (T = b.getExtremes()),
                    (this.min = E(T.min, T.dataMin)),
                    (this.max = E(T.max, T.dataMax)),
                    h.type !== b.options.type && S(11, !0, i))
                  : (l &&
                      y(d) &&
                      A(s) &&
                      A(r) &&
                      (r >= d
                        ? ((L = d), (M = 0))
                        : s <= d && ((O = d), (k = 0))),
                    (this.min = E(D, L, r)),
                    (this.max = E(I, O, s))),
                A(this.max) &&
                  A(this.min) &&
                  (n &&
                    (this.positiveValuesOnly &&
                      !t &&
                      Math.min(this.min, E(r, this.min)) <= 0 &&
                      S(10, !0, i),
                    (this.min = x(n.log2lin(this.min), 16)),
                    (this.max = x(n.log2lin(this.max), 16))),
                  this.range &&
                    A(r) &&
                    ((this.userMin =
                      this.min =
                      D =
                        Math.max(r, this.minFromRange() || 0)),
                    (this.userMax = I = this.max),
                    (this.range = void 0))),
                C(this, 'foundExtremes'),
                this.adjustForMinRange(),
                A(this.min) && A(this.max))
              ) {
                if (
                  (!A(this.userMin) &&
                    A(m) &&
                    m < this.min &&
                    (this.min = D = m),
                  !A(this.userMax) &&
                    A(f) &&
                    f > this.max &&
                    (this.max = I = f),
                  e ||
                    this.axisPointRange ||
                    this.stacking?.usePercentage ||
                    b ||
                    !(w = this.max - this.min) ||
                    (!y(D) && M && (this.min -= w * M),
                    y(I) || !k || (this.max += w * k)),
                  !A(this.userMin) &&
                    A(u) &&
                    (this.min = Math.max(this.min, u)),
                  !A(this.userMax) &&
                    A(p) &&
                    (this.max = Math.min(this.max, p)),
                  l && A(r) && A(s))
                ) {
                  const t = d || 0;
                  !y(D) && this.min < t && r >= t
                    ? (this.min = h.minRange ? Math.min(t, this.max - c) : t)
                    : !y(I) &&
                      this.max > t &&
                      s <= t &&
                      (this.max = h.minRange ? Math.max(t, this.min + c) : t);
                }
                !i.polar &&
                  this.min > this.max &&
                  (y(h.min)
                    ? (this.max = this.min)
                    : y(h.max) && (this.min = this.max)),
                  (w = this.max - this.min);
              }
              if (
                (this.min !== this.max && A(this.min) && A(this.max)
                  ? b && !P && v === b.options.tickPixelInterval
                    ? (this.tickInterval = P = b.tickInterval)
                    : (this.tickInterval = E(
                        P,
                        this.tickAmount
                          ? w / Math.max(this.tickAmount - 1, 1)
                          : void 0,
                        e ? 1 : (w * v) / Math.max(this.len, v)
                      ))
                  : (this.tickInterval = 1),
                a && !t)
              ) {
                const t =
                  this.min !== this.old?.min || this.max !== this.old?.max;
                this.series.forEach(function (e) {
                  (e.forceCrop = e.forceCropping?.()), e.processData(t);
                }),
                  C(this, 'postProcessData', { hasExtremesChanged: t });
              }
              this.setAxisTranslation(),
                C(this, 'initialAxisTranslation'),
                this.pointRange &&
                  !P &&
                  (this.tickInterval = Math.max(
                    this.pointRange,
                    this.tickInterval
                  ));
              const j = E(
                h.minTickInterval,
                o && !this.series.some((t) => t.noSharedTooltip)
                  ? this.closestPointRange
                  : 0
              );
              !P && this.tickInterval < j && (this.tickInterval = j),
                o || n || P || (this.tickInterval = z(this, this.tickInterval)),
                this.tickAmount || (this.tickInterval = this.unsquish()),
                this.setTickPositions();
            }

            setTickPositions() {
              const t = this.options;
              const e = t.tickPositions;
              const i = t.tickPositioner;
              const s = this.getMinorTickInterval();
              const r = !this.isPanning;
              const o = r && t.startOnTick;
              const a = r && t.endOnTick;
              let n = [];
              let h;
              if (
                ((this.tickmarkOffset =
                  this.categories &&
                  t.tickmarkPlacement === 'between' &&
                  this.tickInterval === 1
                    ? 0.5
                    : 0),
                (this.minorTickInterval =
                  s === 'auto' && this.tickInterval
                    ? this.tickInterval / t.minorTicksPerMajor
                    : s),
                (this.single =
                  this.min === this.max &&
                  y(this.min) &&
                  !this.tickAmount &&
                  (this.min % 1 == 0 || !1 !== t.allowDecimals)),
                e)
              )
                n = e.slice();
              else if (A(this.min) && A(this.max)) {
                if (
                  !this.ordinal?.positions &&
                  (this.max - this.min) / this.tickInterval >
                    Math.max(2 * this.len, 200)
                )
                  (n = [this.min, this.max]), S(19, !1, this.chart);
                else if (this.dateTime)
                  n = this.getTimeTicks(
                    this.dateTime.normalizeTimeTickInterval(
                      this.tickInterval,
                      t.units
                    ),
                    this.min,
                    this.max,
                    t.startOfWeek,
                    this.ordinal?.positions,
                    this.closestPointRange,
                    !0
                  );
                else if (this.logarithmic)
                  n = this.logarithmic.getLogTickPositions(
                    this.tickInterval,
                    this.min,
                    this.max
                  );
                else {
                  const t = this.tickInterval;
                  let e = t;
                  for (; e <= 2 * t; )
                    if (
                      ((n = this.getLinearTickPositions(
                        this.tickInterval,
                        this.min,
                        this.max
                      )),
                      this.tickAmount && n.length > this.tickAmount)
                    )
                      this.tickInterval = z(this, (e *= 1.1));
                    else break;
                }
                n.length > this.len &&
                  (n = [n[0], n[n.length - 1]])[0] === n[1] &&
                  (n.length = 1),
                  i &&
                    ((this.tickPositions = n),
                    (h = i.apply(this, [this.min, this.max])) && (n = h));
              }
              (this.tickPositions = n),
                (this.paddedTicks = n.slice(0)),
                this.trimTicks(n, o, a),
                !this.isLinked &&
                  A(this.min) &&
                  A(this.max) &&
                  (this.single &&
                    n.length < 2 &&
                    !this.categories &&
                    !this.series.some(
                      (t) =>
                        t.is('heatmap') &&
                        t.options.pointPlacement === 'between'
                    ) &&
                    ((this.min -= 0.5), (this.max += 0.5)),
                  e || h || this.adjustTickAmount()),
                C(this, 'afterSetTickPositions');
            }

            trimTicks(t, e, i) {
              const s = t[0];
              const r = t[t.length - 1];
              const o = (!this.isOrdinal && this.minPointOffset) || 0;
              if ((C(this, 'trimTicks'), !this.isLinked)) {
                if (e && s !== -1 / 0) this.min = s;
                else for (; this.min - o > t[0]; ) t.shift();
                if (i) this.max = r;
                else for (; this.max + o < t[t.length - 1]; ) t.pop();
                t.length === 0 &&
                  y(s) &&
                  !this.options.tickPositions &&
                  t.push((r + s) / 2);
              }
            }

            alignToOthers() {
              let t;
              const e = this;
              const i = e.chart;
              const s = [this];
              const r = e.options;
              const o = i.options.chart;
              const a = this.coll === 'yAxis' && o.alignThresholds;
              const n = [];
              if (
                ((e.thresholdAlignment = void 0),
                ((!1 !== o.alignTicks && r.alignTicks) || a) &&
                  !1 !== r.startOnTick &&
                  !1 !== r.endOnTick &&
                  !e.logarithmic)
              ) {
                const r = (t) => {
                  const { horiz: e, options: i } = t;
                  return [e ? i.left : i.top, i.width, i.height, i.pane].join(
                    ','
                  );
                };
                const o = r(this);
                i[this.coll].forEach(function (i) {
                  const { series: a } = i;
                  a.length &&
                    a.some((t) => t.visible) &&
                    i !== e &&
                    r(i) === o &&
                    ((t = !0), s.push(i));
                });
              }
              if (t && a) {
                s.forEach((t) => {
                  const i = t.getThresholdAlignment(e);
                  A(i) && n.push(i);
                });
                const t =
                  n.length > 1
                    ? n.reduce((t, e) => (t += e), 0) / n.length
                    : void 0;
                s.forEach((e) => {
                  e.thresholdAlignment = t;
                });
              }
              return t;
            }

            getThresholdAlignment(t) {
              if (
                ((!A(this.dataMin) ||
                  (this !== t &&
                    this.series.some((t) => t.isDirty || t.isDirtyData))) &&
                  this.getSeriesExtremes(),
                A(this.threshold))
              ) {
                let t = m(
                  (this.threshold - (this.dataMin || 0)) /
                    ((this.dataMax || 0) - (this.dataMin || 0)),
                  0,
                  1
                );
                return this.options.reversed && (t = 1 - t), t;
              }
            }

            getTickAmount() {
              const t = this.options;
              const e = t.tickPixelInterval;
              let i = t.tickAmount;
              y(t.tickInterval) ||
                i ||
                !(this.len < e) ||
                this.isRadial ||
                this.logarithmic ||
                !t.startOnTick ||
                !t.endOnTick ||
                (i = 2),
                !i && this.alignToOthers() && (i = Math.ceil(this.len / e) + 1),
                i < 4 && ((this.finalTickAmt = i), (i = 5)),
                (this.tickAmount = i);
            }

            adjustTickAmount() {
              const t = this;
              const {
                finalTickAmt: e,
                max: i,
                min: s,
                options: r,
                tickPositions: o,
                tickAmount: a,
                thresholdAlignment: n,
              } = t;
              const h = o?.length;
              const l = E(t.threshold, t.softThreshold ? 0 : null);
              let d;
              let c;
              let p = t.tickInterval;
              let u;
              const g = () => o.push(x(o[o.length - 1] + p));
              const f = () => o.unshift(x(o[0] - p));
              if (
                (A(n) &&
                  ((u =
                    n < 0.5 ? Math.ceil(n * (a - 1)) : Math.floor(n * (a - 1))),
                  r.reversed && (u = a - 1 - u)),
                t.hasData() && A(s) && A(i))
              ) {
                const n = () => {
                  (t.transA *= (h - 1) / (a - 1)),
                    (t.min = r.startOnTick ? o[0] : Math.min(s, o[0])),
                    (t.max = r.endOnTick
                      ? o[o.length - 1]
                      : Math.max(i, o[o.length - 1]));
                };
                if (A(u) && A(t.threshold)) {
                  for (
                    ;
                    o[u] !== l ||
                    o.length !== a ||
                    o[0] > s ||
                    o[o.length - 1] < i;

                  ) {
                    for (o.length = 0, o.push(t.threshold); o.length < a; )
                      void 0 === o[u] || o[u] > t.threshold ? f() : g();
                    if (p > 8 * t.tickInterval) break;
                    p *= 2;
                  }
                  n();
                } else if (h < a) {
                  for (; o.length < a; ) o.length % 2 || s === l ? g() : f();
                  n();
                }
                if (y(e)) {
                  for (c = d = o.length; c--; )
                    ((e === 3 && c % 2 == 1) ||
                      (e <= 2 && c > 0 && c < d - 1)) &&
                      o.splice(c, 1);
                  t.finalTickAmt = void 0;
                }
              }
            }

            setScale() {
              const { coll: t, stacking: e } = this;
              let i = !1;
              let s = !1;
              this.series.forEach((t) => {
                (i = i || t.isDirtyData || t.isDirty),
                  (s = s || (t.xAxis && t.xAxis.isDirty) || !1);
              }),
                this.setAxisSize();
              const r = this.len !== (this.old && this.old.len);
              r ||
              i ||
              s ||
              this.isLinked ||
              this.forceRedraw ||
              this.userMin !== (this.old && this.old.userMin) ||
              this.userMax !== (this.old && this.old.userMax) ||
              this.alignToOthers()
                ? (e && t === 'yAxis' && e.buildStacks(),
                  (this.forceRedraw = !1),
                  this.userMinRange || (this.minRange = void 0),
                  this.getSeriesExtremes(),
                  this.setTickInterval(),
                  e && t === 'xAxis' && e.buildStacks(),
                  this.isDirty ||
                    (this.isDirty =
                      r ||
                      this.min !== this.old?.min ||
                      this.max !== this.old?.max))
                : e && e.cleanStacks(),
                i && delete this.allExtremes,
                C(this, 'afterSetScale');
            }

            setExtremes(t, e, i = !0, s, r) {
              this.series.forEach((t) => {
                delete t.kdTree;
              }),
                C(this, 'setExtremes', (r = k(r, { min: t, max: e })), (t) => {
                  (this.userMin = t.min),
                    (this.userMax = t.max),
                    (this.eventArgs = t),
                    i && this.chart.redraw(s);
                });
            }

            setAxisSize() {
              const t = this.chart;
              const e = this.options;
              const i = e.offsets || [0, 0, 0, 0];
              const s = this.horiz;
              const r = (this.width = Math.round(
                I(E(e.width, t.plotWidth - i[3] + i[1]), t.plotWidth)
              ));
              const o = (this.height = Math.round(
                I(E(e.height, t.plotHeight - i[0] + i[2]), t.plotHeight)
              ));
              const a = (this.top = Math.round(
                I(E(e.top, t.plotTop + i[0]), t.plotHeight, t.plotTop)
              ));
              const n = (this.left = Math.round(
                I(E(e.left, t.plotLeft + i[3]), t.plotWidth, t.plotLeft)
              ));
              (this.bottom = t.chartHeight - o - a),
                (this.right = t.chartWidth - r - n),
                (this.len = Math.max(s ? r : o, 0)),
                (this.pos = s ? n : a);
            }

            getExtremes() {
              const t = this.logarithmic;
              return {
                min: t ? x(t.lin2log(this.min)) : this.min,
                max: t ? x(t.lin2log(this.max)) : this.max,
                dataMin: this.dataMin,
                dataMax: this.dataMax,
                userMin: this.userMin,
                userMax: this.userMax,
              };
            }

            getThreshold(t) {
              const e = this.logarithmic;
              const i = e ? e.lin2log(this.min) : this.min;
              const s = e ? e.lin2log(this.max) : this.max;
              return (
                t === null || t === -1 / 0
                  ? (t = i)
                  : t === 1 / 0
                    ? (t = s)
                    : i > t
                      ? (t = i)
                      : s < t && (t = s),
                this.translate(t, 0, 1, 0, 1)
              );
            }

            autoLabelAlign(t) {
              const e = (E(t, 0) - 90 * this.side + 720) % 360;
              const i = { align: 'center' };
              return (
                C(this, 'autoLabelAlign', i, function (t) {
                  e > 15 && e < 165
                    ? (t.align = 'right')
                    : e > 195 && e < 345 && (t.align = 'left');
                }),
                i.align
              );
            }

            tickSize(t) {
              const e = this.options;
              const i = E(
                e[t === 'tick' ? 'tickWidth' : 'minorTickWidth'],
                t === 'tick' && this.isXAxis && !this.categories ? 1 : 0
              );
              let s = e[t === 'tick' ? 'tickLength' : 'minorTickLength'];
              let r;
              i &&
                s &&
                (e[`${t}Position`] === 'inside' && (s = -s), (r = [s, i]));
              const o = { tickSize: r };
              return C(this, 'afterTickSize', o), o.tickSize;
            }

            labelMetrics() {
              const t = this.chart.renderer;
              const e = this.ticks;
              const i = e[Object.keys(e)[0]] || {};
              return this.chart.renderer.fontMetrics(
                i.label || i.movedLabel || t.box
              );
            }

            unsquish() {
              const t = this.options.labels;
              const e = this.horiz;
              const i = this.tickInterval;
              const s =
                this.len /
                (((this.categories ? 1 : 0) + this.max - this.min) / i);
              const r = t.rotation;
              const o = this.labelMetrics().h;
              const a = Math.max(this.max - this.min, 0);
              const n = function (t) {
                let e = t / (s || 1);
                return (
                  (e = e > 1 ? Math.ceil(e) : 1) * i > a &&
                    t !== 1 / 0 &&
                    s !== 1 / 0 &&
                    a &&
                    (e = Math.ceil(a / i)),
                  x(e * i)
                );
              };
              let h = i;
              let l;
              let d = Number.MAX_VALUE;
              let c;
              if (e) {
                if (
                  (!t.staggerLines &&
                    (A(r)
                      ? (c = [r])
                      : s < t.autoRotationLimit && (c = t.autoRotation)),
                  c)
                ) {
                  let t;
                  let e;
                  for (const i of c)
                    (i === r || (i && i >= -90 && i <= 90)) &&
                      (e =
                        (t = n(Math.abs(o / Math.sin(u * i)))) +
                        Math.abs(i / 360)) < d &&
                      ((d = e), (l = i), (h = t));
                }
              } else h = n(0.75 * o);
              return (
                (this.autoRotation = c),
                (this.labelRotation = E(l, A(r) ? r : 0)),
                t.step ? i : h
              );
            }

            getSlotWidth(t) {
              const e = this.chart;
              const i = this.horiz;
              const s = this.options.labels;
              const r = Math.max(
                this.tickPositions.length - (this.categories ? 0 : 1),
                1
              );
              const o = e.margin[3];
              if (t && A(t.slotWidth)) return t.slotWidth;
              if (i && s.step < 2)
                return s.rotation
                  ? 0
                  : ((this.staggerLines || 1) * this.len) / r;
              if (!i) {
                const t = s.style.width;
                if (void 0 !== t) return parseInt(String(t), 10);
                if (o) return o - e.spacing[3];
              }
              return 0.33 * e.chartWidth;
            }

            renderUnsquish() {
              const t = this.chart;
              const e = t.renderer;
              const i = this.tickPositions;
              const s = this.ticks;
              const r = this.options.labels;
              const o = r.style;
              const a = this.horiz;
              const n = this.getSlotWidth();
              const h = Math.max(1, Math.round(n - 2 * r.padding));
              const l = {};
              const d = this.labelMetrics();
              const c = o.textOverflow;
              let p;
              let u;
              let g = 0;
              let f;
              let m;
              if (
                (P(r.rotation) || (l.rotation = r.rotation || 0),
                i.forEach(function (t) {
                  const e = s[t];
                  e.movedLabel && e.replaceMovedLabel(),
                    e &&
                      e.label &&
                      e.label.textPxLength > g &&
                      (g = e.label.textPxLength);
                }),
                (this.maxLabelLength = g),
                this.autoRotation)
              )
                g > h && g > d.h
                  ? (l.rotation = this.labelRotation)
                  : (this.labelRotation = 0);
              else if (n && ((p = h), !c))
                for (u = 'clip', m = i.length; !a && m--; )
                  (f = s[i[m]].label) &&
                    (f.styles.textOverflow === 'ellipsis'
                      ? f.css({ textOverflow: 'clip' })
                      : f.textPxLength > n && f.css({ width: `${n}px` }),
                    f.getBBox().height > this.len / i.length - (d.h - d.f) &&
                      (f.specificTextOverflow = 'ellipsis'));
              l.rotation &&
                ((p = g > 0.5 * t.chartHeight ? 0.33 * t.chartHeight : g),
                c || (u = 'ellipsis')),
                (this.labelAlign =
                  r.align || this.autoLabelAlign(this.labelRotation)),
                this.labelAlign && (l.align = this.labelAlign),
                i.forEach(function (t) {
                  const e = s[t];
                  const i = e && e.label;
                  const r = o.width;
                  const a = {};
                  i &&
                    (i.attr(l),
                    e.shortenLabel
                      ? e.shortenLabel()
                      : p &&
                          !r &&
                          o.whiteSpace !== 'nowrap' &&
                          (p < i.textPxLength || i.element.tagName === 'SPAN')
                        ? ((a.width = `${p}px`),
                          c || (a.textOverflow = i.specificTextOverflow || u),
                          i.css(a))
                        : !i.styles.width ||
                          a.width ||
                          r ||
                          i.css({ width: null }),
                    delete i.specificTextOverflow,
                    (e.rotation = l.rotation));
                }, this),
                (this.tickRotCorr = e.rotCorr(
                  d.b,
                  this.labelRotation || 0,
                  this.side !== 0
                ));
            }

            hasData() {
              return (
                this.series.some(function (t) {
                  return t.hasData();
                }) ||
                (this.options.showEmpty && y(this.min) && y(this.max))
              );
            }

            addTitle(t) {
              let e;
              const i = this.chart.renderer;
              const s = this.horiz;
              const r = this.opposite;
              const o = this.options.title;
              const a = this.chart.styledMode;
              this.axisTitle ||
                ((e = o.textAlign) ||
                  (e = (
                    s
                      ? { low: 'left', middle: 'center', high: 'right' }
                      : {
                          low: r ? 'right' : 'left',
                          middle: 'center',
                          high: r ? 'left' : 'right',
                        }
                  )[o.align]),
                (this.axisTitle = i
                  .text(o.text || '', 0, 0, o.useHTML)
                  .attr({ zIndex: 7, rotation: o.rotation || 0, align: e })
                  .addClass('highcharts-axis-title')),
                a || this.axisTitle.css(L(o.style)),
                this.axisTitle.add(this.axisGroup),
                (this.axisTitle.isNew = !0)),
                a ||
                  o.style.width ||
                  this.isRadial ||
                  this.axisTitle.css({ width: `${this.len}px` }),
                this.axisTitle[t ? 'show' : 'hide'](t);
            }

            generateTick(t) {
              const e = this.ticks;
              e[t] ? e[t].addLabel() : (e[t] = new a(this, t));
            }

            createGroups() {
              const { axisParent: t, chart: e, coll: i, options: s } = this;
              const r = e.renderer;
              const o = (e, o, a) =>
                r
                  .g(e)
                  .attr({ zIndex: a })
                  .addClass(
                    `highcharts-${i.toLowerCase()}${o} ${
                      this.isRadial ? `highcharts-radial-axis${o} ` : ''
                    }${s.className || ''}`
                  )
                  .add(t);
              this.axisGroup ||
                ((this.gridGroup = o('grid', '-grid', s.gridZIndex)),
                (this.axisGroup = o('axis', '', s.zIndex)),
                (this.labelGroup = o(
                  'axis-labels',
                  '-labels',
                  s.labels.zIndex
                )));
            }

            getOffset() {
              const t = this;
              const {
                chart: e,
                horiz: i,
                options: s,
                side: r,
                ticks: o,
                tickPositions: a,
                coll: n,
              } = t;
              const h = e.inverted && !t.isZAxis ? [1, 0, 3, 2][r] : r;
              const l = t.hasData();
              const d = s.title;
              const c = s.labels;
              const p = A(s.crossing);
              const u = e.axisOffset;
              const g = e.clipOffset;
              const f = [-1, 1, 1, -1][r];
              let m;
              let x = 0;
              let b;
              let v = 0;
              let S = 0;
              let k;
              let M;
              if (
                ((t.showAxis = m = l || s.showEmpty),
                (t.staggerLines = (t.horiz && c.staggerLines) || void 0),
                t.createGroups(),
                l || t.isLinked
                  ? (a.forEach(function (e) {
                      t.generateTick(e);
                    }),
                    t.renderUnsquish(),
                    (t.reserveSpaceDefault =
                      r === 0 ||
                      r === 2 ||
                      { 1: 'left', 3: 'right' }[r] === t.labelAlign),
                    E(
                      c.reserveSpace,
                      !p && null,
                      t.labelAlign === 'center' || null,
                      t.reserveSpaceDefault
                    ) &&
                      a.forEach(function (t) {
                        S = Math.max(o[t].getLabelSize(), S);
                      }),
                    t.staggerLines && (S *= t.staggerLines),
                    (t.labelOffset = S * (t.opposite ? -1 : 1)))
                  : D(o, function (t, e) {
                      t.destroy(), delete o[e];
                    }),
                d?.text &&
                  !1 !== d.enabled &&
                  (t.addTitle(m),
                  m &&
                    !p &&
                    !1 !== d.reserveSpace &&
                    ((t.titleOffset = x =
                      t.axisTitle.getBBox()[i ? 'height' : 'width']),
                    (v = y((b = d.offset)) ? 0 : E(d.margin, i ? 5 : 10)))),
                t.renderLine(),
                (t.offset = f * E(s.offset, u[r] ? u[r] + (s.margin || 0) : 0)),
                (t.tickRotCorr = t.tickRotCorr || { x: 0, y: 0 }),
                (M =
                  r === 0
                    ? -t.labelMetrics().h
                    : r === 2
                      ? t.tickRotCorr.y
                      : 0),
                (k = Math.abs(S) + v),
                S &&
                  ((k -= M),
                  (k +=
                    f *
                    (i
                      ? E(c.y, t.tickRotCorr.y + f * c.distance)
                      : E(c.x, f * c.distance)))),
                (t.axisTitleMargin = E(b, k)),
                t.getMaxLabelDimensions &&
                  (t.maxLabelDimensions = t.getMaxLabelDimensions(o, a)),
                n !== 'colorAxis')
              ) {
                const e = this.tickSize('tick');
                u[r] = Math.max(
                  u[r],
                  (t.axisTitleMargin || 0) + x + f * t.offset,
                  k,
                  a && a.length && e ? e[0] + f * t.offset : 0
                );
                const i =
                  !t.axisLine || s.offset
                    ? 0
                    : 2 * Math.floor(t.axisLine.strokeWidth() / 2);
                g[h] = Math.max(g[h], i);
              }
              C(this, 'afterGetOffset');
            }

            getLinePath(t) {
              const e = this.chart;
              const i = this.opposite;
              const s = this.offset;
              const r = this.horiz;
              const o = this.left + (i ? this.width : 0) + s;
              const a = e.chartHeight - this.bottom - (i ? this.height : 0) + s;
              return (
                i && (t *= -1),
                e.renderer.crispLine(
                  [
                    ['M', r ? this.left : o, r ? a : this.top],
                    [
                      'L',
                      r ? e.chartWidth - this.right : o,
                      r ? a : e.chartHeight - this.bottom,
                    ],
                  ],
                  t
                )
              );
            }

            renderLine() {
              this.axisLine ||
                ((this.axisLine = this.chart.renderer
                  .path()
                  .addClass('highcharts-axis-line')
                  .add(this.axisGroup)),
                this.chart.styledMode ||
                  this.axisLine.attr({
                    stroke: this.options.lineColor,
                    'stroke-width': this.options.lineWidth,
                    zIndex: 7,
                  }));
            }

            getTitlePosition(t) {
              const e = this.horiz;
              const i = this.left;
              const s = this.top;
              const r = this.len;
              const o = this.options.title;
              const a = e ? i : s;
              const n = this.opposite;
              const h = this.offset;
              const l = o.x;
              const d = o.y;
              const c = this.chart.renderer.fontMetrics(t);
              const p = t ? Math.max(t.getBBox(!1, 0).height - c.h - 1, 0) : 0;
              const u = {
                low: a + (e ? 0 : r),
                middle: a + r / 2,
                high: a + (e ? r : 0),
              }[o.align];
              const g =
                (e ? s + this.height : i) +
                (e ? 1 : -1) * (n ? -1 : 1) * (this.axisTitleMargin || 0) +
                [-p, p, c.f, -p][this.side];
              const f = {
                x: e ? u + l : g + (n ? this.width : 0) + h + l,
                y: e ? g + d - (n ? this.height : 0) + h : u + d,
              };
              return C(this, 'afterGetTitlePosition', { titlePosition: f }), f;
            }

            renderMinorTick(t, e) {
              const i = this.minorTicks;
              i[t] || (i[t] = new a(this, t, 'minor')),
                e && i[t].isNew && i[t].render(null, !0),
                i[t].render(null, !1, 1);
            }

            renderTick(t, e, i) {
              const s = this.isLinked;
              const r = this.ticks;
              (!s ||
                (t >= this.min && t <= this.max) ||
                (this.grid && this.grid.isColumn)) &&
                (r[t] || (r[t] = new a(this, t)),
                i && r[t].isNew && r[t].render(e, !0, -1),
                r[t].render(e));
            }

            render() {
              let t;
              let e;
              const i = this;
              const s = i.chart;
              const r = i.logarithmic;
              const n = s.renderer;
              const l = i.options;
              const d = i.isLinked;
              const c = i.tickPositions;
              const p = i.axisTitle;
              const u = i.ticks;
              const g = i.minorTicks;
              const f = i.alternateBands;
              const m = l.stackLabels;
              const x = l.alternateGridColor;
              const y = l.crossing;
              const b = i.tickmarkOffset;
              const v = i.axisLine;
              const S = i.showAxis;
              const k = h(n.globalAnimation);
              if (
                ((i.labelEdge.length = 0),
                (i.overlap = !1),
                [u, g, f].forEach(function (t) {
                  D(t, function (t) {
                    t.isActive = !1;
                  });
                }),
                A(y))
              ) {
                const t = this.isXAxis ? s.yAxis[0] : s.xAxis[0];
                const e = [1, -1, -1, 1][this.side];
                if (t) {
                  let s = t.toPixels(y, !0);
                  i.horiz && (s = t.len - s), (i.offset = e * s);
                }
              }
              if (i.hasData() || d) {
                const n = i.chart.hasRendered && i.old && A(i.old.min);
                i.minorTickInterval &&
                  !i.categories &&
                  i.getMinorTickPositions().forEach(function (t) {
                    i.renderMinorTick(t, n);
                  }),
                  c.length &&
                    (c.forEach(function (t, e) {
                      i.renderTick(t, e, n);
                    }),
                    b &&
                      (i.min === 0 || i.single) &&
                      (u[-1] || (u[-1] = new a(i, -1, null, !0)),
                      u[-1].render(-1))),
                  x &&
                    c.forEach(function (a, n) {
                      (e = void 0 !== c[n + 1] ? c[n + 1] + b : i.max - b),
                        n % 2 == 0 &&
                          a < i.max &&
                          e <= i.max + (s.polar ? -b : b) &&
                          (f[a] || (f[a] = new o.PlotLineOrBand(i, {})),
                          (t = a + b),
                          (f[a].options = {
                            from: r ? r.lin2log(t) : t,
                            to: r ? r.lin2log(e) : e,
                            color: x,
                            className: 'highcharts-alternate-grid',
                          }),
                          f[a].render(),
                          (f[a].isActive = !0));
                    }),
                  i._addedPlotLB ||
                    ((i._addedPlotLB = !0),
                    (l.plotLines || [])
                      .concat(l.plotBands || [])
                      .forEach(function (t) {
                        i.addPlotBandOrLine(t);
                      }));
              }
              [u, g, f].forEach(function (t) {
                const e = [];
                const i = k.duration;
                D(t, function (t, i) {
                  t.isActive ||
                    (t.render(i, !1, 0), (t.isActive = !1), e.push(i));
                }),
                  R(
                    function () {
                      let i = e.length;
                      for (; i--; )
                        t[e[i]] &&
                          !t[e[i]].isActive &&
                          (t[e[i]].destroy(), delete t[e[i]]);
                    },
                    t !== f && s.hasRendered && i ? i : 0
                  );
              }),
                v &&
                  (v[v.isPlaced ? 'animate' : 'attr']({
                    d: this.getLinePath(v.strokeWidth()),
                  }),
                  (v.isPlaced = !0),
                  v[S ? 'show' : 'hide'](S)),
                p &&
                  S &&
                  (p[p.isNew ? 'attr' : 'animate'](i.getTitlePosition(p)),
                  (p.isNew = !1)),
                m && m.enabled && i.stacking && i.stacking.renderStackTotals(),
                (i.old = {
                  len: i.len,
                  max: i.max,
                  min: i.min,
                  transA: i.transA,
                  userMax: i.userMax,
                  userMin: i.userMin,
                }),
                (i.isDirty = !1),
                C(this, 'afterRender');
            }

            redraw() {
              this.visible &&
                (this.render(),
                this.plotLinesAndBands.forEach(function (t) {
                  t.render();
                })),
                this.series.forEach(function (t) {
                  t.isDirty = !0;
                });
            }

            getKeepProps() {
              return this.keepProps || N.keepProps;
            }

            destroy(t) {
              const e = this;
              const i = e.plotLinesAndBands;
              const s = this.eventOptions;
              if (
                (C(this, 'destroy', { keepEvents: t }),
                t || j(e),
                [e.ticks, e.minorTicks, e.alternateBands].forEach(function (t) {
                  b(t);
                }),
                i)
              ) {
                let t = i.length;
                for (; t--; ) i[t].destroy();
              }
              for (const t in ([
                'axisLine',
                'axisTitle',
                'axisGroup',
                'gridGroup',
                'labelGroup',
                'cross',
                'scrollbar',
              ].forEach(function (t) {
                e[t] && (e[t] = e[t].destroy());
              }),
              e.plotLinesAndBandsGroups))
                e.plotLinesAndBandsGroups[t] =
                  e.plotLinesAndBandsGroups[t].destroy();
              D(e, function (t, i) {
                e.getKeepProps().indexOf(i) === -1 && delete e[i];
              }),
                (this.eventOptions = s);
            }

            drawCrosshair(t, e) {
              const s = this.crosshair;
              const r = E(s && s.snap, !0);
              const o = this.chart;
              let a;
              let n;
              let h;
              let l = this.cross;
              let d;
              if (
                (C(this, 'drawCrosshair', { e: t, point: e }),
                t || (t = this.cross && this.cross.e),
                s && !1 !== (y(e) || !r))
              ) {
                if (
                  (r
                    ? y(e) &&
                      (n = E(
                        this.coll !== 'colorAxis' ? e.crosshairPos : null,
                        this.isXAxis ? e.plotX : this.len - e.plotY
                      ))
                    : (n =
                        t &&
                        (this.horiz
                          ? t.chartX - this.pos
                          : this.len - t.chartY + this.pos)),
                  y(n) &&
                    ((d = {
                      value: e && (this.isXAxis ? e.x : E(e.stackY, e.y)),
                      translatedValue: n,
                    }),
                    o.polar &&
                      k(d, {
                        isCrosshair: !0,
                        chartX: t && t.chartX,
                        chartY: t && t.chartY,
                        point: e,
                      }),
                    (a = this.getPlotLinePath(d) || null)),
                  !y(a))
                ) {
                  this.hideCrosshair();
                  return;
                }
                (h = this.categories && !this.isRadial),
                  l ||
                    ((this.cross = l =
                      o.renderer
                        .path()
                        .addClass(
                          `highcharts-crosshair highcharts-crosshair-${
                            h ? 'category ' : 'thin '
                          }${s.className || ''}`
                        )
                        .attr({ zIndex: E(s.zIndex, 2) })
                        .add()),
                    !o.styledMode &&
                      (l
                        .attr({
                          stroke:
                            s.color ||
                            (h
                              ? i.parse('#ccd3ff').setOpacity(0.25).get()
                              : '#cccccc'),
                          'stroke-width': E(s.width, 1),
                        })
                        .css({ 'pointer-events': 'none' }),
                      s.dashStyle && l.attr({ dashstyle: s.dashStyle }))),
                  l.show().attr({ d: a }),
                  h && !s.width && l.attr({ 'stroke-width': this.transA }),
                  (this.cross.e = t);
              } else this.hideCrosshair();
              C(this, 'afterDrawCrosshair', { e: t, point: e });
            }

            hideCrosshair() {
              this.cross && this.cross.hide(), C(this, 'afterHideCrosshair');
            }

            update(t, e) {
              const i = this.chart;
              (t = L(this.userOptions, t)),
                this.destroy(!0),
                this.init(i, t),
                (i.isDirtyBox = !0),
                E(e, !0) && i.redraw();
            }

            remove(t) {
              const e = this.chart;
              const i = this.coll;
              const s = this.series;
              let r = s.length;
              for (; r--; ) s[r] && s[r].remove(!1);
              v(e.axes, this),
                v(e[i] || [], this),
                e.orderItems(i),
                this.destroy(),
                (e.isDirtyBox = !0),
                E(t, !0) && e.redraw();
            }

            setTitle(t, e) {
              this.update({ title: t }, e);
            }

            setCategories(t, e) {
              this.update({ categories: t }, e);
            }
          }
          return (
            (N.keepProps = [
              'coll',
              'extKey',
              'hcEvents',
              'names',
              'series',
              'userMax',
              'userMin',
            ]),
            N
          );
        }
      ),
      i(e, 'Core/Axis/DateTimeAxis.js', [e['Core/Utilities.js']], function (t) {
        let e;
        const {
          addEvent: i,
          getMagnitude: s,
          normalizeTickInterval: r,
          timeUnits: o,
        } = t;
        return (
          (function (t) {
            function e() {
              return this.chart.time.getTimeTicks.apply(
                this.chart.time,
                arguments
              );
            }
            function a() {
              if (this.options.type !== 'datetime') {
                this.dateTime = void 0;
                return;
              }
              this.dateTime || (this.dateTime = new n(this));
            }
            t.compose = function (t) {
              return (
                t.keepProps.includes('dateTime') ||
                  (t.keepProps.push('dateTime'),
                  (t.prototype.getTimeTicks = e),
                  i(t, 'afterSetOptions', a)),
                t
              );
            };
            class n {
              constructor(t) {
                this.axis = t;
              }

              normalizeTimeTickInterval(t, e) {
                const i = e || [
                  ['millisecond', [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]],
                  ['second', [1, 2, 5, 10, 15, 30]],
                  ['minute', [1, 2, 5, 10, 15, 30]],
                  ['hour', [1, 2, 3, 4, 6, 8, 12]],
                  ['day', [1, 2]],
                  ['week', [1, 2]],
                  ['month', [1, 2, 3, 4, 6]],
                  ['year', null],
                ];
                let a = i[i.length - 1];
                let n = o[a[0]];
                let h = a[1];
                let l;
                for (
                  l = 0;
                  l < i.length &&
                  ((n = o[(a = i[l])[0]]),
                  (h = a[1]),
                  !i[l + 1] ||
                    !(t <= (n * h[h.length - 1] + o[i[l + 1][0]]) / 2));
                  l++
                );
                n === o.year && t < 5 * n && (h = [1, 2, 5]);
                const d = r(
                  t / n,
                  h,
                  a[0] === 'year' ? Math.max(s(t / n), 1) : 1
                );
                return { unitRange: n, count: d, unitName: a[0] };
              }

              getXDateFormat(t, e) {
                const { axis: i } = this;
                const s = i.chart.time;
                return i.closestPointRange
                  ? s.getDateFormat(
                      i.closestPointRange,
                      t,
                      i.options.startOfWeek,
                      e
                    ) || s.resolveDTLFormat(e.year).main
                  : s.resolveDTLFormat(e.day).main;
              }
            }
            t.Additions = n;
          })(e || (e = {})),
          e
        );
      }),
      i(
        e,
        'Core/Axis/LogarithmicAxis.js',
        [e['Core/Utilities.js']],
        function (t) {
          let e;
          const { addEvent: i, normalizeTickInterval: s, pick: r } = t;
          return (
            (function (t) {
              function e(t) {
                const e = t.userOptions;
                let i = this.logarithmic;
                e.type !== 'logarithmic'
                  ? (this.logarithmic = void 0)
                  : i || (i = this.logarithmic = new a(this));
              }
              function o() {
                const t = this.logarithmic;
                t &&
                  ((this.lin2val = function (e) {
                    return t.lin2log(e);
                  }),
                  (this.val2lin = function (e) {
                    return t.log2lin(e);
                  }));
              }
              t.compose = function (t) {
                return (
                  t.keepProps.includes('logarithmic') ||
                    (t.keepProps.push('logarithmic'),
                    i(t, 'init', e),
                    i(t, 'afterInit', o)),
                  t
                );
              };
              class a {
                constructor(t) {
                  this.axis = t;
                }

                getLogTickPositions(t, e, i, o) {
                  const a = this.axis;
                  const n = a.len;
                  const h = a.options;
                  let l = [];
                  if ((o || (this.minorAutoInterval = void 0), t >= 0.5))
                    (t = Math.round(t)),
                      (l = a.getLinearTickPositions(t, e, i));
                  else if (t >= 0.08) {
                    let s;
                    let r;
                    let a;
                    let n;
                    let h;
                    let d;
                    let c;
                    const p = Math.floor(e);
                    for (
                      s =
                        t > 0.3
                          ? [1, 2, 4]
                          : t > 0.15
                            ? [1, 2, 4, 6, 8]
                            : [1, 2, 3, 4, 5, 6, 7, 8, 9],
                        r = p;
                      r < i + 1 && !c;
                      r++
                    )
                      for (a = 0, n = s.length; a < n && !c; a++)
                        (h = this.log2lin(this.lin2log(r) * s[a])) > e &&
                          (!o || d <= i) &&
                          void 0 !== d &&
                          l.push(d),
                          d > i && (c = !0),
                          (d = h);
                  } else {
                    const d = this.lin2log(e);
                    const c = this.lin2log(i);
                    const p = o ? a.getMinorTickInterval() : h.tickInterval;
                    const u = h.tickPixelInterval / (o ? 5 : 1);
                    const g = o ? n / a.tickPositions.length : n;
                    (t = s(
                      (t = r(
                        p === 'auto' ? null : p,
                        this.minorAutoInterval,
                        ((c - d) * u) / (g || 1)
                      ))
                    )),
                      (l = a.getLinearTickPositions(t, d, c).map(this.log2lin)),
                      o || (this.minorAutoInterval = t / 5);
                  }
                  return o || (a.tickInterval = t), l;
                }

                lin2log(t) {
                  return 10 ** t;
                }

                log2lin(t) {
                  return Math.log(t) / Math.LN10;
                }
              }
              t.Additions = a;
            })(e || (e = {})),
            e
          );
        }
      ),
      i(
        e,
        'Core/Axis/PlotLineOrBand/PlotLineOrBandAxis.js',
        [e['Core/Utilities.js']],
        function (t) {
          let e;
          const { erase: i, extend: s, isNumber: r } = t;
          return (
            (function (t) {
              let e;
              function o(t) {
                return this.addPlotBandOrLine(t, 'plotBands');
              }
              function a(t, i) {
                const s = this.userOptions;
                let r = new e(this, t);
                if ((this.visible && (r = r.render()), r)) {
                  if (
                    (this._addedPlotLB ||
                      ((this._addedPlotLB = !0),
                      (s.plotLines || [])
                        .concat(s.plotBands || [])
                        .forEach((t) => {
                          this.addPlotBandOrLine(t);
                        })),
                    i)
                  ) {
                    const e = s[i] || [];
                    e.push(t), (s[i] = e);
                  }
                  this.plotLinesAndBands.push(r);
                }
                return r;
              }
              function n(t) {
                return this.addPlotBandOrLine(t, 'plotLines');
              }
              function h(t, e, i) {
                i = i || this.options;
                const s = this.getPlotLinePath({
                  value: e,
                  force: !0,
                  acrossPanes: i.acrossPanes,
                });
                const o = [];
                const a = this.horiz;
                const n =
                  !r(this.min) ||
                  !r(this.max) ||
                  (t < this.min && e < this.min) ||
                  (t > this.max && e > this.max);
                const h = this.getPlotLinePath({
                  value: t,
                  force: !0,
                  acrossPanes: i.acrossPanes,
                });
                let l;
                let d = 1;
                let c;
                if (h && s)
                  for (
                    n && ((c = h.toString() === s.toString()), (d = 0)), l = 0;
                    l < h.length;
                    l += 2
                  ) {
                    const t = h[l];
                    const e = h[l + 1];
                    const i = s[l];
                    const r = s[l + 1];
                    (t[0] === 'M' || t[0] === 'L') &&
                      (e[0] === 'M' || e[0] === 'L') &&
                      (i[0] === 'M' || i[0] === 'L') &&
                      (r[0] === 'M' || r[0] === 'L') &&
                      (a && i[1] === t[1]
                        ? ((i[1] += d), (r[1] += d))
                        : a || i[2] !== t[2] || ((i[2] += d), (r[2] += d)),
                      o.push(
                        ['M', t[1], t[2]],
                        ['L', e[1], e[2]],
                        ['L', r[1], r[2]],
                        ['L', i[1], i[2]],
                        ['Z']
                      )),
                      (o.isFlat = c);
                  }
                return o;
              }
              function l(t) {
                this.removePlotBandOrLine(t);
              }
              function d(t) {
                const e = this.plotLinesAndBands;
                const s = this.options;
                const r = this.userOptions;
                if (e) {
                  let o = e.length;
                  for (; o--; ) e[o].id === t && e[o].destroy();
                  [
                    s.plotLines || [],
                    r.plotLines || [],
                    s.plotBands || [],
                    r.plotBands || [],
                  ].forEach(function (e) {
                    for (o = e.length; o--; )
                      (e[o] || {}).id === t && i(e, e[o]);
                  });
                }
              }
              function c(t) {
                this.removePlotBandOrLine(t);
              }
              t.compose = function (t, i) {
                const r = i.prototype;
                return (
                  r.addPlotBand ||
                    ((e = t),
                    s(r, {
                      addPlotBand: o,
                      addPlotLine: n,
                      addPlotBandOrLine: a,
                      getPlotBandPath: h,
                      removePlotBand: l,
                      removePlotLine: c,
                      removePlotBandOrLine: d,
                    })),
                  i
                );
              };
            })(e || (e = {})),
            e
          );
        }
      ),
      i(
        e,
        'Core/Axis/PlotLineOrBand/PlotLineOrBand.js',
        [
          e['Core/Axis/PlotLineOrBand/PlotLineOrBandAxis.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e) {
          const {
            arrayMax: i,
            arrayMin: s,
            defined: r,
            destroyObjectProperties: o,
            erase: a,
            fireEvent: n,
            merge: h,
            objectEach: l,
            pick: d,
          } = e;
          class c {
            static compose(e) {
              return t.compose(c, e);
            }

            constructor(t, e) {
              (this.axis = t), (this.options = e), (this.id = e.id);
            }

            render() {
              n(this, 'render');
              const { axis: t, options: e } = this;
              const { horiz: i, logarithmic: s } = t;
              const { color: o, events: a, zIndex: c = 0 } = e;
              const p = {};
              const u = t.chart.renderer;
              const g = e.to;
              const f = e.from;
              const m = e.value;
              const x = e.borderWidth;
              let y = e.label;
              let { label: b, svgElem: v } = this;
              let S = [];
              let k;
              const C = r(f) && r(g);
              const M = r(m);
              const w = !v;
              const T = {
                class: `highcharts-plot-${
                  C ? 'band ' : 'line '
                }${e.className || ''}`,
              };
              let A = C ? 'bands' : 'lines';
              if (
                (!t.chart.styledMode &&
                  (M
                    ? ((T.stroke = o || '#999999'),
                      (T['stroke-width'] = d(e.width, 1)),
                      e.dashStyle && (T.dashstyle = e.dashStyle))
                    : C &&
                      ((T.fill = o || '#e6e9ff'),
                      x &&
                        ((T.stroke = e.borderColor), (T['stroke-width'] = x)))),
                (p.zIndex = c),
                (A += `-${c}`),
                (k = t.plotLinesAndBandsGroups[A]) ||
                  (t.plotLinesAndBandsGroups[A] = k =
                    u.g(`plot-${A}`).attr(p).add()),
                v || (this.svgElem = v = u.path().attr(T).add(k)),
                r(m))
              )
                S = t.getPlotLinePath({
                  value: s?.log2lin(m) ?? m,
                  lineWidth: v.strokeWidth(),
                  acrossPanes: e.acrossPanes,
                });
              else {
                if (!(r(f) && r(g))) return;
                S = t.getPlotBandPath(
                  s?.log2lin(f) ?? f,
                  s?.log2lin(g) ?? g,
                  e
                );
              }
              return (
                !this.eventsAdded &&
                  a &&
                  (l(a, (t, e) => {
                    v?.on(e, (t) => {
                      a[e].apply(this, [t]);
                    });
                  }),
                  (this.eventsAdded = !0)),
                (w || !v.d) && S?.length
                  ? v.attr({ d: S })
                  : v &&
                    (S
                      ? (v.show(), v.animate({ d: S }))
                      : v.d && (v.hide(), b && (this.label = b = b.destroy()))),
                y &&
                (r(y.text) || r(y.formatter)) &&
                S?.length &&
                t.width > 0 &&
                t.height > 0 &&
                !S.isFlat
                  ? ((y = h(
                      {
                        align: i && C ? 'center' : void 0,
                        x: i ? !C && 4 : 10,
                        verticalAlign: !i && C ? 'middle' : void 0,
                        y: i ? (C ? 16 : 10) : C ? 6 : -4,
                        rotation: i && !C ? 90 : 0,
                      },
                      y
                    )),
                    this.renderLabel(y, S, C, c))
                  : b && b.hide(),
                this
              );
            }

            renderLabel(t, e, r, o) {
              const a = this.axis;
              const n = a.chart.renderer;
              let l = this.label;
              l ||
                ((this.label = l =
                  n.text(this.getLabelText(t), 0, 0, t.useHTML).attr({
                    align: t.textAlign || t.align,
                    rotation: t.rotation,
                    class: `highcharts-plot-${r ? 'band' : 'line'}-label ${
                      t.className || ''
                    }`,
                    zIndex: o,
                  })),
                a.chart.styledMode ||
                  l.css(
                    h({ fontSize: '0.8em', textOverflow: 'ellipsis' }, t.style)
                  ),
                l.add());
              const d = e.xBounds || [e[0][1], e[1][1], r ? e[2][1] : e[0][1]];
              const c = e.yBounds || [e[0][2], e[1][2], r ? e[2][2] : e[0][2]];
              const p = s(d);
              const u = s(c);
              if (
                (l.align(t, !1, {
                  x: p,
                  y: u,
                  width: i(d) - p,
                  height: i(c) - u,
                }),
                !l.alignValue || l.alignValue === 'left')
              ) {
                const e = t.clip ? a.width : a.chart.chartWidth;
                l.css({
                  width: `${
                    l.rotation === 90
                      ? a.height - (l.alignAttr.y - a.top)
                      : e - (l.alignAttr.x - a.left)
                  }px`,
                });
              }
              l.show(!0);
            }

            getLabelText(t) {
              return r(t.formatter) ? t.formatter.call(this) : t.text;
            }

            destroy() {
              a(this.axis.plotLinesAndBands, this), delete this.axis, o(this);
            }
          }
          return c;
        }
      ),
      i(
        e,
        'Core/Tooltip.js',
        [
          e['Core/Templating.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/RendererUtilities.js'],
          e['Core/Renderer/RendererRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r) {
          let o;
          const { format: a } = t;
          const { composed: n, doc: h, isSafari: l } = e;
          const { distribute: d } = i;
          const {
            addEvent: c,
            clamp: p,
            css: u,
            discardElement: g,
            extend: f,
            fireEvent: m,
            isArray: x,
            isNumber: y,
            isString: b,
            merge: v,
            pick: S,
            pushUnique: k,
            splat: C,
            syncTimeout: M,
          } = r;
          class w {
            constructor(t, e, i) {
              (this.allowShared = !0),
                (this.crosshairs = []),
                (this.distance = 0),
                (this.isHidden = !0),
                (this.isSticky = !1),
                (this.now = {}),
                (this.options = {}),
                (this.outside = !1),
                (this.chart = t),
                this.init(t, e),
                (this.pointer = i);
            }

            bodyFormatter(t) {
              return t.map(function (t) {
                const e = t.series.tooltipOptions;
                return (
                  e[`${t.point.formatPrefix || 'point'}Formatter`] ||
                  t.point.tooltipFormatter
                ).call(
                  t.point,
                  e[`${t.point.formatPrefix || 'point'}Format`] || ''
                );
              });
            }

            cleanSplit(t) {
              this.chart.series.forEach(function (e) {
                const i = e && e.tt;
                i &&
                  (!i.isActive || t ? (e.tt = i.destroy()) : (i.isActive = !1));
              });
            }

            defaultFormatter(t) {
              let e;
              const i = this.points || C(this);
              return (
                (e = (e = [t.tooltipFooterHeaderFormatter(i[0])]).concat(
                  t.bodyFormatter(i)
                )).push(t.tooltipFooterHeaderFormatter(i[0], !0)),
                e
              );
            }

            destroy() {
              this.label && (this.label = this.label.destroy()),
                this.split &&
                  (this.cleanSplit(!0),
                  this.tt && (this.tt = this.tt.destroy())),
                this.renderer &&
                  ((this.renderer = this.renderer.destroy()),
                  g(this.container)),
                r.clearTimeout(this.hideTimer),
                r.clearTimeout(this.tooltipTimeout);
            }

            getAnchor(t, e) {
              let i;
              const { chart: s, pointer: r } = this;
              const o = s.inverted;
              const a = s.plotTop;
              const n = s.plotLeft;
              if (
                ((t = C(t))[0].series &&
                  t[0].series.yAxis &&
                  !t[0].series.yAxis.options.reversedStacks &&
                  (t = t.slice().reverse()),
                this.followPointer && e)
              )
                void 0 === e.chartX && (e = r.normalize(e)),
                  (i = [e.chartX - n, e.chartY - a]);
              else if (t[0].tooltipPos) i = t[0].tooltipPos;
              else {
                let s = 0;
                let r = 0;
                t.forEach(function (t) {
                  const e = t.pos(!0);
                  e && ((s += e[0]), (r += e[1]));
                }),
                  (s /= t.length),
                  (r /= t.length),
                  this.shared &&
                    t.length > 1 &&
                    e &&
                    (o ? (s = e.chartX) : (r = e.chartY)),
                  (i = [s - n, r - a]);
              }
              return i.map(Math.round);
            }

            getClassName(t, e, i) {
              const s = this.options;
              const r = t.series;
              const o = r.options;
              return [
                s.className,
                'highcharts-label',
                i && 'highcharts-tooltip-header',
                e ? 'highcharts-tooltip-box' : 'highcharts-tooltip',
                !i && `highcharts-color-${S(t.colorIndex, r.colorIndex)}`,
                o && o.className,
              ]
                .filter(b)
                .join(' ');
            }

            getLabel() {
              const t = this;
              const i = this.chart.styledMode;
              const r = this.options;
              const o = this.split && this.allowShared;
              let a = this.container;
              let n = this.chart.renderer;
              if (this.label) {
                const t = !this.label.hasClass('highcharts-label');
                ((!o && t) || (o && !t)) && this.destroy();
              }
              if (!this.label) {
                if (this.outside) {
                  const t = this.chart.options.chart.style;
                  const i = s.getRendererType();
                  (this.container = a = e.doc.createElement('div')),
                    (a.className = 'highcharts-tooltip-container'),
                    u(a, {
                      position: 'absolute',
                      top: '1px',
                      pointerEvents: 'none',
                      zIndex: Math.max(
                        this.options.style.zIndex || 0,
                        ((t && t.zIndex) || 0) + 3
                      ),
                    }),
                    (this.renderer = n =
                      new i(a, 0, 0, t, void 0, void 0, n.styledMode));
                }
                if (
                  (o
                    ? (this.label = n.g('tooltip'))
                    : ((this.label = n
                        .label(
                          '',
                          0,
                          0,
                          r.shape,
                          void 0,
                          void 0,
                          r.useHTML,
                          void 0,
                          'tooltip'
                        )
                        .attr({ padding: r.padding, r: r.borderRadius })),
                      i ||
                        this.label
                          .attr({
                            fill: r.backgroundColor,
                            'stroke-width': r.borderWidth || 0,
                          })
                          .css(r.style)
                          .css({
                            pointerEvents:
                              r.style.pointerEvents ||
                              (this.shouldStickOnContact() ? 'auto' : 'none'),
                          })),
                  t.outside)
                ) {
                  const e = this.label;
                  const { xSetter: i, ySetter: s } = e;
                  (e.xSetter = function (s) {
                    i.call(e, t.distance), a && (a.style.left = `${s}px`);
                  }),
                    (e.ySetter = function (i) {
                      s.call(e, t.distance), a && (a.style.top = `${i}px`);
                    });
                }
                this.label.attr({ zIndex: 8 }).shadow(r.shadow).add();
              }
              return (
                a && !a.parentElement && e.doc.body.appendChild(a), this.label
              );
            }

            getPlayingField() {
              const { body: t, documentElement: e } = h;
              const { chart: i, distance: s, outside: r } = this;
              return {
                width: r
                  ? Math.max(
                      t.scrollWidth,
                      e.scrollWidth,
                      t.offsetWidth,
                      e.offsetWidth,
                      e.clientWidth
                    ) -
                    2 * s
                  : i.chartWidth,
                height: r
                  ? Math.max(
                      t.scrollHeight,
                      e.scrollHeight,
                      t.offsetHeight,
                      e.offsetHeight,
                      e.clientHeight
                    )
                  : i.chartHeight,
              };
            }

            getPosition(t, e, i) {
              const { distance: s, chart: r, outside: o, pointer: a } = this;
              const { inverted: n, plotLeft: h, plotTop: l, polar: d } = r;
              const { plotX: c = 0, plotY: p = 0 } = i;
              const u = {};
              const g = (n && i.h) || 0;
              const { height: f, width: m } = this.getPlayingField();
              const x = a.getChartPosition();
              const y = (t) => t * x.scaleX;
              const b = (t) => t * x.scaleY;
              const v = (i) => {
                const a = i === 'x';
                return [i, a ? m : f, a ? t : e].concat(
                  o
                    ? [
                        a ? y(t) : b(e),
                        a ? x.left - s + y(c + h) : x.top - s + b(p + l),
                        0,
                        a ? m : f,
                      ]
                    : [
                        a ? t : e,
                        a ? c + h : p + l,
                        a ? h : l,
                        a ? h + r.plotWidth : l + r.plotHeight,
                      ]
                );
              };
              let k = v('y');
              let C = v('x');
              let M;
              let w = !!i.negative;
              !d && r.hoverSeries?.yAxis?.reversed && (w = !w);
              const T = !this.followPointer && S(i.ttBelow, !d && !n === w);
              const A = function (t, e, i, r, a, n, h) {
                const l = o ? (t === 'y' ? b(s) : y(s)) : s;
                const d = (i - r) / 2;
                const c = r < a - s;
                const p = a + s + r < e;
                const f = a - l - i + d;
                const m = a + l - d;
                if (T && p) u[t] = m;
                else if (!T && c) u[t] = f;
                else if (c) u[t] = Math.min(h - r, f - g < 0 ? f : f - g);
                else {
                  if (!p) return !1;
                  u[t] = Math.max(n, m + g + i > e ? m : m + g);
                }
              };
              const P = function (t, e, i, r, o) {
                if (o < s || o > e - s) return !1;
                o < i / 2
                  ? (u[t] = 1)
                  : o > e - r / 2
                    ? (u[t] = e - r - 2)
                    : (u[t] = o - i / 2);
              };
              const L = function (t) {
                ([k, C] = [C, k]), (M = t);
              };
              const O = () => {
                !1 !== A.apply(0, k)
                  ? !1 !== P.apply(0, C) || M || (L(!0), O())
                  : M
                    ? (u.x = u.y = 0)
                    : (L(!0), O());
              };
              return ((n && !d) || this.len > 1) && L(), O(), u;
            }

            hide(t) {
              const e = this;
              r.clearTimeout(this.hideTimer),
                (t = S(t, this.options.hideDelay)),
                this.isHidden ||
                  (this.hideTimer = M(function () {
                    const i = e.getLabel();
                    e.getLabel().animate(
                      { opacity: 0 },
                      {
                        duration: t ? 150 : t,
                        complete: () => {
                          i.hide(), e.container && e.container.remove();
                        },
                      }
                    ),
                      (e.isHidden = !0);
                  }, t));
            }

            init(t, e) {
              (this.chart = t),
                (this.options = e),
                (this.crosshairs = []),
                (this.now = { x: 0, y: 0 }),
                (this.isHidden = !0),
                (this.split = e.split && !t.inverted && !t.polar),
                (this.shared = e.shared || this.split),
                (this.outside = S(
                  e.outside,
                  !!(t.scrollablePixelsX || t.scrollablePixelsY)
                ));
            }

            shouldStickOnContact(t) {
              return !!(
                !this.followPointer &&
                this.options.stickOnContact &&
                (!t || this.pointer.inClass(t.target, 'highcharts-tooltip'))
              );
            }

            move(t, e, i, s) {
              const o = this;
              const a = o.now;
              const n =
                !1 !== o.options.animation &&
                !o.isHidden &&
                (Math.abs(t - a.x) > 1 || Math.abs(e - a.y) > 1);
              const h = o.followPointer || o.len > 1;
              f(a, {
                x: n ? (2 * a.x + t) / 3 : t,
                y: n ? (a.y + e) / 2 : e,
                anchorX: h ? void 0 : n ? (2 * a.anchorX + i) / 3 : i,
                anchorY: h ? void 0 : n ? (a.anchorY + s) / 2 : s,
              }),
                o.getLabel().attr(a),
                o.drawTracker(),
                n &&
                  (r.clearTimeout(this.tooltipTimeout),
                  (this.tooltipTimeout = setTimeout(function () {
                    o && o.move(t, e, i, s);
                  }, 32)));
            }

            refresh(t, e) {
              const { chart: i, options: s, pointer: o, shared: n } = this;
              const h = C(t);
              const l = h[0];
              const d = [];
              const c = s.format;
              const p = s.formatter || this.defaultFormatter;
              const u = i.styledMode;
              let g = {};
              if (!s.enabled || !l.series) return;
              r.clearTimeout(this.hideTimer),
                (this.allowShared = !(
                  !x(t) &&
                  t.series &&
                  t.series.noSharedTooltip
                )),
                (this.followPointer =
                  !this.split && l.series.tooltipOptions.followPointer);
              const f = this.getAnchor(t, e);
              const y = f[0];
              const v = f[1];
              n && this.allowShared
                ? (o.applyInactiveState(h),
                  h.forEach(function (t) {
                    t.setState('hover'), d.push(t.getLabelConfig());
                  }),
                  ((g = l.getLabelConfig()).points = d))
                : (g = l.getLabelConfig()),
                (this.len = d.length);
              const k = b(c) ? a(c, g, i) : p.call(g, this);
              const M = l.series;
              if (
                ((this.distance = S(M.tooltipOptions.distance, 16)), !1 === k)
              )
                this.hide();
              else {
                if (this.split && this.allowShared) this.renderSplit(k, h);
                else {
                  let t = y;
                  let r = v;
                  if (
                    (e &&
                      o.isDirectTouch &&
                      ((t = e.chartX - i.plotLeft), (r = e.chartY - i.plotTop)),
                    i.polar ||
                      !1 === M.options.clip ||
                      h.some(
                        (e) =>
                          o.isDirectTouch || e.series.shouldShowTooltip(t, r)
                      ))
                  ) {
                    const t = this.getLabel();
                    (!s.style.width || u) &&
                      t.css({
                        width: `${
                          (this.outside ? this.getPlayingField() : i.spacingBox)
                            .width
                        }px`,
                      }),
                      t.attr({ text: k && k.join ? k.join('') : k }),
                      t.addClass(this.getClassName(l), !0),
                      u ||
                        t.attr({
                          stroke:
                            s.borderColor || l.color || M.color || '#666666',
                        }),
                      this.updatePosition({
                        plotX: y,
                        plotY: v,
                        negative: l.negative,
                        ttBelow: l.ttBelow,
                        h: f[2] || 0,
                      });
                  } else {
                    this.hide();
                    return;
                  }
                }
                this.isHidden &&
                  this.label &&
                  this.label.attr({ opacity: 1 }).show(),
                  (this.isHidden = !1);
              }
              m(this, 'refresh');
            }

            renderSplit(t, e) {
              const i = this;
              const {
                chart: s,
                chart: {
                  chartWidth: r,
                  chartHeight: o,
                  plotHeight: a,
                  plotLeft: n,
                  plotTop: c,
                  scrollablePixelsY: u = 0,
                  scrollablePixelsX: g,
                  styledMode: m,
                },
                distance: x,
                options: y,
                options: { positioner: v },
                pointer: k,
              } = i;
              const { scrollLeft: C = 0, scrollTop: M = 0 } =
                s.scrollablePlotArea?.scrollingContainer || {};
              const w =
                i.outside && typeof g !== 'number'
                  ? h.documentElement.getBoundingClientRect()
                  : { left: C, right: C + r, top: M, bottom: M + o };
              const T = i.getLabel();
              const A = this.renderer || s.renderer;
              const P = !!(s.xAxis[0] && s.xAxis[0].opposite);
              const { left: L, top: O } = k.getChartPosition();
              const D = c + M;
              const E = 0;
              const I = a - u;
              function j(t, e, s, r, o = !0) {
                let a;
                let n;
                return (
                  s
                    ? ((a = P ? 0 : I),
                      (n = p(
                        t - r / 2,
                        w.left,
                        w.right - r - (i.outside ? L : 0)
                      )))
                    : ((a = e - D),
                      (n = p(
                        (n = o ? t - r - x : t + x),
                        o ? n : w.left,
                        w.right
                      ))),
                  { x: n, y: a }
                );
              }
              b(t) && (t = [!1, t]);
              let B = t.slice(0, e.length + 1).reduce(function (t, s, r) {
                if (!1 !== s && s !== '') {
                  const o = e[r - 1] || {
                    isHeader: !0,
                    plotX: e[0].plotX,
                    plotY: a,
                    series: {},
                  };
                  const h = o.isHeader;
                  const l = h ? i : o.series;
                  const d = (l.tt = (function (t, e, s) {
                    let r = t;
                    const { isHeader: o, series: a } = e;
                    if (!r) {
                      const t = { padding: y.padding, r: y.borderRadius };
                      m ||
                        ((t.fill = y.backgroundColor),
                        (t['stroke-width'] = y.borderWidth ?? 1)),
                        (r = A.label(
                          '',
                          0,
                          0,
                          y[o ? 'headerShape' : 'shape'],
                          void 0,
                          void 0,
                          y.useHTML
                        )
                          .addClass(i.getClassName(e, !0, o))
                          .attr(t)
                          .add(T));
                    }
                    return (
                      (r.isActive = !0),
                      r.attr({ text: s }),
                      m ||
                        r.css(y.style).attr({
                          stroke:
                            y.borderColor || e.color || a.color || '#333333',
                        }),
                      r
                    );
                  })(l.tt, o, s.toString()));
                  const u = d.getBBox();
                  const g = u.width + d.strokeWidth();
                  h && ((E = u.height), (I += E), P && (D -= E));
                  const { anchorX: f, anchorY: b } = (function (t) {
                    let e;
                    let i;
                    const {
                      isHeader: s,
                      plotX: r = 0,
                      plotY: o = 0,
                      series: h,
                    } = t;
                    if (s) (e = Math.max(n + r, n)), (i = c + a / 2);
                    else {
                      const { xAxis: t, yAxis: s } = h;
                      (e = t.pos + p(r, -x, t.len + x)),
                        h.shouldShowTooltip(0, s.pos - c + o, {
                          ignoreX: !0,
                        }) && (i = s.pos + o);
                    }
                    return {
                      anchorX: (e = p(e, w.left - x, w.right + x)),
                      anchorY: i,
                    };
                  })(o);
                  if (typeof b === 'number') {
                    const e = u.height + 1;
                    const s = v ? v.call(i, g, e, o) : j(f, b, h, g);
                    t.push({
                      align: v ? 0 : void 0,
                      anchorX: f,
                      anchorY: b,
                      boxWidth: g,
                      point: o,
                      rank: S(s.rank, h ? 1 : 0),
                      size: e,
                      target: s.y,
                      tt: d,
                      x: s.x,
                    });
                  } else d.isActive = !1;
                }
                return t;
              }, []);
              !v &&
                B.some((t) => {
                  const { outside: e } = i;
                  const s = (e ? L : 0) + t.anchorX;
                  return (
                    (s < w.left && s + t.boxWidth < w.right) ||
                    (s < L - w.left + t.boxWidth && w.right - s > s)
                  );
                }) &&
                (B = B.map((t) => {
                  const { x: e, y: i } = j(
                    t.anchorX,
                    t.anchorY,
                    t.point.isHeader,
                    t.boxWidth,
                    !1
                  );
                  return f(t, { target: i, x: e });
                })),
                i.cleanSplit(),
                d(B, I);
              const R = { left: L, right: L };
              B.forEach(function (t) {
                const { x: e, boxWidth: s, isHeader: r } = t;
                !r &&
                  (i.outside && L + e < R.left && (R.left = L + e),
                  !r && i.outside && R.left + s > R.right && (R.right = L + e));
              }),
                B.forEach(function (t) {
                  const {
                    x: e,
                    anchorX: s,
                    anchorY: r,
                    pos: o,
                    point: { isHeader: a },
                  } = t;
                  const n = {
                    visibility: void 0 === o ? 'hidden' : 'inherit',
                    x: e,
                    y: (o || 0) + D,
                    anchorX: s,
                    anchorY: r,
                  };
                  if (i.outside && e < s) {
                    const t = L - R.left;
                    t > 0 &&
                      (a || ((n.x = e + t), (n.anchorX = s + t)),
                      a &&
                        ((n.x = (R.right - R.left) / 2), (n.anchorX = s + t)));
                  }
                  t.tt.attr(n);
                });
              const { container: z, outside: N, renderer: W } = i;
              if (N && z && W) {
                const { width: t, height: e, x: i, y: s } = T.getBBox();
                W.setSize(t + i, e + s, !1),
                  (z.style.left = `${R.left}px`),
                  (z.style.top = `${O}px`);
              }
              l && T.attr({ opacity: T.opacity === 1 ? 0.999 : 1 });
            }

            drawTracker() {
              if (!this.shouldStickOnContact()) {
                this.tracker && (this.tracker = this.tracker.destroy());
                return;
              }
              const t = this.chart;
              const e = this.label;
              const i = this.shared ? t.hoverPoints : t.hoverPoint;
              if (!e || !i) return;
              const s = { x: 0, y: 0, width: 0, height: 0 };
              const r = this.getAnchor(i);
              const o = e.getBBox();
              (r[0] += t.plotLeft - (e.translateX || 0)),
                (r[1] += t.plotTop - (e.translateY || 0)),
                (s.x = Math.min(0, r[0])),
                (s.y = Math.min(0, r[1])),
                (s.width =
                  r[0] < 0
                    ? Math.max(Math.abs(r[0]), o.width - r[0])
                    : Math.max(Math.abs(r[0]), o.width)),
                (s.height =
                  r[1] < 0
                    ? Math.max(Math.abs(r[1]), o.height - Math.abs(r[1]))
                    : Math.max(Math.abs(r[1]), o.height)),
                this.tracker
                  ? this.tracker.attr(s)
                  : ((this.tracker = e.renderer
                      .rect(s)
                      .addClass('highcharts-tracker')
                      .add(e)),
                    t.styledMode ||
                      this.tracker.attr({ fill: 'rgba(0,0,0,0)' }));
            }

            styledModeFormat(t) {
              return t
                .replace(
                  'style="font-size: 0.8em"',
                  'class="highcharts-header"'
                )
                .replace(
                  /style="color:{(point|series)\.color}"/g,
                  'class="highcharts-color-{$1.colorIndex} {series.options.className} {point.options.className}"'
                );
            }

            tooltipFooterHeaderFormatter(t, e) {
              const i = t.series;
              const s = i.tooltipOptions;
              const r = i.xAxis;
              const o = r && r.dateTime;
              const n = { isFooter: e, labelConfig: t };
              let h = s.xDateFormat;
              let l = s[e ? 'footerFormat' : 'headerFormat'];
              return (
                m(this, 'headerFormatter', n, function (e) {
                  o &&
                    !h &&
                    y(t.key) &&
                    (h = o.getXDateFormat(t.key, s.dateTimeLabelFormats)),
                    o &&
                      h &&
                      ((t.point && t.point.tooltipDateKeys) || ['key']).forEach(
                        function (t) {
                          l = l.replace(`{point.${t}}`, `{point.${t}:${h}}`);
                        }
                      ),
                    i.chart.styledMode && (l = this.styledModeFormat(l)),
                    (e.text = a(l, { point: t, series: i }, this.chart));
                }),
                n.text
              );
            }

            update(t) {
              this.destroy(), this.init(this.chart, v(!0, this.options, t));
            }

            updatePosition(t) {
              const {
                chart: e,
                container: i,
                distance: s,
                options: r,
                pointer: o,
                renderer: a,
              } = this;
              const { height: n = 0, width: h = 0 } = this.getLabel();
              const {
                left: l,
                top: d,
                scaleX: c,
                scaleY: p,
              } = o.getChartPosition();
              const g = (r.positioner || this.getPosition).call(this, h, n, t);
              let f = (t.plotX || 0) + e.plotLeft;
              let m = (t.plotY || 0) + e.plotTop;
              let x;
              a &&
                i &&
                (r.positioner && ((g.x += l - s), (g.y += d - s)),
                (x = (r.borderWidth || 0) + 2 * s + 2),
                a.setSize(h + x, n + x, !1),
                (c !== 1 || p !== 1) &&
                  (u(i, { transform: `scale(${c}, ${p})` }),
                  (f *= c),
                  (m *= p)),
                (f += l - g.x),
                (m += d - g.y)),
                this.move(Math.round(g.x), Math.round(g.y || 0), f, m);
            }
          }
          return (
            ((o = w || (w = {})).compose = function (t) {
              k(n, 'Core.Tooltip') &&
                c(t, 'afterInit', function () {
                  const t = this.chart;
                  t.options.tooltip &&
                    (t.tooltip = new o(t, t.options.tooltip, this));
                });
            }),
            w
          );
        }
      ),
      i(
        e,
        'Core/Series/Point.js',
        [
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Defaults.js'],
          e['Core/Templating.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r) {
          const { animObject: o } = e;
          const { defaultOptions: a } = i;
          const { format: n } = s;
          const {
            addEvent: h,
            erase: l,
            extend: d,
            fireEvent: c,
            getNestedProperty: p,
            isArray: u,
            isFunction: g,
            isNumber: f,
            isObject: m,
            merge: x,
            pick: y,
            syncTimeout: b,
            removeEvent: v,
            uniqueKey: S,
          } = r;
          class k {
            animateBeforeDestroy() {
              const t = this;
              const e = { x: t.startXPos, opacity: 0 };
              const i = t.getGraphicalProps();
              i.singular.forEach(function (i) {
                t[i] = t[i].animate(
                  i === 'dataLabel'
                    ? { x: t[i].startXPos, y: t[i].startYPos, opacity: 0 }
                    : e
                );
              }),
                i.plural.forEach(function (e) {
                  t[e].forEach(function (e) {
                    e.element &&
                      e.animate(
                        d(
                          { x: t.startXPos },
                          e.startYPos ? { x: e.startXPos, y: e.startYPos } : {}
                        )
                      );
                  });
                });
            }

            applyOptions(t, e) {
              const i = this.series;
              const s = i.options.pointValKey || i.pointValKey;
              return (
                d(this, (t = k.prototype.optionsToObject.call(this, t))),
                (this.options = this.options ? d(this.options, t) : t),
                t.group && delete this.group,
                t.dataLabels && delete this.dataLabels,
                s && (this.y = k.prototype.getNestedProperty.call(this, s)),
                this.selected && (this.state = 'select'),
                'name' in this &&
                  void 0 === e &&
                  i.xAxis &&
                  i.xAxis.hasNames &&
                  (this.x = i.xAxis.nameToX(this)),
                void 0 === this.x && i
                  ? void 0 === e
                    ? (this.x = i.autoIncrement())
                    : (this.x = e)
                  : f(t.x) &&
                    i.options.relativeXValue &&
                    (this.x = i.autoIncrement(t.x)),
                (this.isNull = this.isValid && !this.isValid()),
                (this.formatPrefix = this.isNull ? 'null' : 'point'),
                this
              );
            }

            destroy() {
              if (!this.destroyed) {
                const t = this;
                const e = t.series;
                const i = e.chart;
                const s = e.options.dataSorting;
                const r = i.hoverPoints;
                const a = o(t.series.chart.renderer.globalAnimation);
                const n = () => {
                  for (const e in ((t.graphic ||
                    t.graphics ||
                    t.dataLabel ||
                    t.dataLabels) &&
                    (v(t), t.destroyElements()),
                  t))
                    delete t[e];
                };
                t.legendItem && i.legend.destroyItem(t),
                  r &&
                    (t.setState(), l(r, t), r.length || (i.hoverPoints = null)),
                  t === i.hoverPoint && t.onMouseOut(),
                  s && s.enabled
                    ? (this.animateBeforeDestroy(), b(n, a.duration))
                    : n(),
                  i.pointCount--;
              }
              this.destroyed = !0;
            }

            destroyElements(t) {
              const e = this;
              const i = e.getGraphicalProps(t);
              i.singular.forEach(function (t) {
                e[t] = e[t].destroy();
              }),
                i.plural.forEach(function (t) {
                  e[t].forEach(function (t) {
                    t && t.element && t.destroy();
                  }),
                    delete e[t];
                });
            }

            firePointEvent(t, e, i) {
              const s = this;
              const r = this.series.options;
              s.manageEvent(t),
                t === 'click' &&
                  r.allowPointSelect &&
                  (i = function (t) {
                    !s.destroyed &&
                      s.select &&
                      s.select(null, t.ctrlKey || t.metaKey || t.shiftKey);
                  }),
                c(s, t, e, i);
            }

            getClassName() {
              return `highcharts-point${
                this.selected ? ' highcharts-point-select' : ''
              }${this.negative ? ' highcharts-negative' : ''}${
                this.isNull ? ' highcharts-null-point' : ''
              }${
                void 0 !== this.colorIndex
                  ? ` highcharts-color-${this.colorIndex}`
                  : ''
              }${this.options.className ? ` ${this.options.className}` : ''}${
                this.zone && this.zone.className
                  ? ` ${this.zone.className.replace('highcharts-negative', '')}`
                  : ''
              }`;
            }

            getGraphicalProps(t) {
              let e;
              let i;
              const s = this;
              const r = [];
              const o = { singular: [], plural: [] };
              for (
                (t = t || { graphic: 1, dataLabel: 1 }).graphic &&
                  r.push('graphic', 'connector'),
                  t.dataLabel &&
                    r.push('dataLabel', 'dataLabelPath', 'dataLabelUpper'),
                  i = r.length;
                i--;

              )
                s[(e = r[i])] && o.singular.push(e);
              return (
                ['graphic', 'dataLabel'].forEach(function (e) {
                  const i = `${e}s`;
                  t[e] && s[i] && o.plural.push(i);
                }),
                o
              );
            }

            getLabelConfig() {
              return {
                x: this.category,
                y: this.y,
                color: this.color,
                colorIndex: this.colorIndex,
                key: this.name || this.category,
                series: this.series,
                point: this,
                percentage: this.percentage,
                total: this.total || this.stackTotal,
              };
            }

            getNestedProperty(t) {
              return t
                ? t.indexOf('custom.') === 0
                  ? p(t, this.options)
                  : this[t]
                : void 0;
            }

            getZone() {
              const t = this.series;
              const e = t.zones;
              const i = t.zoneAxis || 'y';
              let s;
              let r = 0;
              for (s = e[0]; this[i] >= s.value; ) s = e[++r];
              return (
                this.nonZonedColor || (this.nonZonedColor = this.color),
                s && s.color && !this.options.color
                  ? (this.color = s.color)
                  : (this.color = this.nonZonedColor),
                s
              );
            }

            hasNewShapeType() {
              return (
                (this.graphic &&
                  (this.graphic.symbolName ||
                    this.graphic.element.nodeName)) !== this.shapeType
              );
            }

            constructor(t, e, i) {
              (this.formatPrefix = 'point'),
                (this.visible = !0),
                (this.series = t),
                this.applyOptions(e, i),
                this.id ?? (this.id = S()),
                this.resolveColor(),
                t.chart.pointCount++,
                c(this, 'afterInit');
            }

            isValid() {
              return (f(this.x) || this.x instanceof Date) && f(this.y);
            }

            optionsToObject(t) {
              const e = this.series;
              const i = e.options.keys;
              const s = i || e.pointArrayMap || ['y'];
              const r = s.length;
              let o = {};
              let a;
              let n = 0;
              let h = 0;
              if (f(t) || t === null) o[s[0]] = t;
              else if (u(t))
                for (
                  !i &&
                  t.length > r &&
                  ((a = typeof t[0]) == 'string'
                    ? (o.name = t[0])
                    : a === 'number' && (o.x = t[0]),
                  n++);
                  h < r;

                )
                  (i && void 0 === t[n]) ||
                    (s[h].indexOf('.') > 0
                      ? k.prototype.setNestedProperty(o, t[n], s[h])
                      : (o[s[h]] = t[n])),
                    n++,
                    h++;
              else
                typeof t === 'object' &&
                  ((o = t),
                  t.dataLabels && (e.hasDataLabels = () => !0),
                  t.marker && (e._hasPointMarkers = !0));
              return o;
            }

            pos(t, e = this.plotY) {
              if (!this.destroyed) {
                const { plotX: i, series: s } = this;
                const { chart: r, xAxis: o, yAxis: a } = s;
                let n = 0;
                let h = 0;
                if (f(i) && f(e))
                  return (
                    t &&
                      ((n = o ? o.pos : r.plotLeft),
                      (h = a ? a.pos : r.plotTop)),
                    r.inverted && o && a
                      ? [a.len - e + h, o.len - i + n]
                      : [i + n, e + h]
                  );
              }
            }

            resolveColor() {
              const t = this.series;
              const e = t.chart.options.chart;
              const i = t.chart.styledMode;
              let s;
              let r;
              let o = e.colorCount;
              let a;
              delete this.nonZonedColor,
                t.options.colorByPoint
                  ? (i ||
                      ((s = (r = t.options.colors || t.chart.options.colors)[
                        t.colorCounter
                      ]),
                      (o = r.length)),
                    (a = t.colorCounter),
                    t.colorCounter++,
                    t.colorCounter === o && (t.colorCounter = 0))
                  : (i || (s = t.color), (a = t.colorIndex)),
                (this.colorIndex = y(this.options.colorIndex, a)),
                (this.color = y(this.options.color, s));
            }

            setNestedProperty(t, e, i) {
              return (
                i.split('.').reduce(function (t, i, s, r) {
                  const o = r.length - 1 === s;
                  return (t[i] = o ? e : m(t[i], !0) ? t[i] : {}), t[i];
                }, t),
                t
              );
            }

            shouldDraw() {
              return !this.isNull;
            }

            tooltipFormatter(t) {
              const e = this.series;
              const i = e.tooltipOptions;
              const s = y(i.valueDecimals, '');
              const r = i.valuePrefix || '';
              const o = i.valueSuffix || '';
              return (
                e.chart.styledMode && (t = e.chart.tooltip.styledModeFormat(t)),
                (e.pointArrayMap || ['y']).forEach(function (e) {
                  (e = `{point.${e}`),
                    (r || o) &&
                      (t = t.replace(RegExp(`${e}}`, 'g'), `${r + e}}${o}`)),
                    (t = t.replace(RegExp(`${e}}`, 'g'), `${e}:,.${s}f}`));
                }),
                n(t, { point: this, series: this.series }, e.chart)
              );
            }

            update(t, e, i, s) {
              let r;
              const o = this;
              const a = o.series;
              const n = o.graphic;
              const h = a.chart;
              const l = a.options;
              function d() {
                o.applyOptions(t);
                const s = n && o.hasMockGraphic;
                const d = o.y === null ? !s : s;
                n && d && ((o.graphic = n.destroy()), delete o.hasMockGraphic),
                  m(t, !0) &&
                    (n &&
                      n.element &&
                      t &&
                      t.marker &&
                      void 0 !== t.marker.symbol &&
                      (o.graphic = n.destroy()),
                    t?.dataLabels &&
                      o.dataLabel &&
                      (o.dataLabel = o.dataLabel.destroy())),
                  (r = o.index),
                  a.updateParallelArrays(o, r),
                  (l.data[r] =
                    m(l.data[r], !0) || m(t, !0) ? o.options : y(t, l.data[r])),
                  (a.isDirty = a.isDirtyData = !0),
                  !a.fixedBox && a.hasCartesianSeries && (h.isDirtyBox = !0),
                  l.legendType === 'point' && (h.isDirtyLegend = !0),
                  e && h.redraw(i);
              }
              (e = y(e, !0)),
                !1 === s ? d() : o.firePointEvent('update', { options: t }, d);
            }

            remove(t, e) {
              this.series.removePoint(this.series.data.indexOf(this), t, e);
            }

            select(t, e) {
              const i = this;
              const s = i.series;
              const r = s.chart;
              (t = y(t, !i.selected)),
                (this.selectedStaging = t),
                i.firePointEvent(
                  t ? 'select' : 'unselect',
                  { accumulate: e },
                  function () {
                    (i.selected = i.options.selected = t),
                      (s.options.data[s.data.indexOf(i)] = i.options),
                      i.setState(t && 'select'),
                      e ||
                        r.getSelectedPoints().forEach(function (t) {
                          const e = t.series;
                          t.selected &&
                            t !== i &&
                            ((t.selected = t.options.selected = !1),
                            (e.options.data[e.data.indexOf(t)] = t.options),
                            t.setState(
                              r.hoverPoints && e.options.inactiveOtherPoints
                                ? 'inactive'
                                : ''
                            ),
                            t.firePointEvent('unselect'));
                        });
                  }
                ),
                delete this.selectedStaging;
            }

            onMouseOver(t) {
              const { inverted: e, pointer: i } = this.series.chart;
              i &&
                ((t = t
                  ? i.normalize(t)
                  : i.getChartCoordinatesFromPoint(this, e)),
                i.runPointActions(t, this));
            }

            onMouseOut() {
              const t = this.series.chart;
              this.firePointEvent('mouseOut'),
                this.series.options.inactiveOtherPoints ||
                  (t.hoverPoints || []).forEach(function (t) {
                    t.setState();
                  }),
                (t.hoverPoints = t.hoverPoint = null);
            }

            manageEvent(t) {
              const e = x(this.series.options.point, this.options);
              const i = e.events?.[t];
              g(i) &&
              (!this.hcEvents?.[t] ||
                this.hcEvents?.[t]?.map((t) => t.fn).indexOf(i) === -1)
                ? (h(this, t, i), (this.hasImportedEvents = !0))
                : this.hasImportedEvents &&
                  !i &&
                  this.hcEvents?.[t] &&
                  (v(this, t),
                  delete this.hcEvents[t],
                  Object.keys(this.hcEvents) || (this.hasImportedEvents = !1));
            }

            setState(e, i) {
              const s = this.series;
              const r = this.state;
              const o = s.options.states[e || 'normal'] || {};
              const n = a.plotOptions[s.type].marker && s.options.marker;
              const h = n && !1 === n.enabled;
              const l = (n && n.states && n.states[e || 'normal']) || {};
              const p = !1 === l.enabled;
              const u = this.marker || {};
              const g = s.chart;
              const m = n && s.markerAttribs;
              let x = s.halo;
              let b;
              let v;
              let S;
              let k = s.stateMarkerGraphic;
              let C;
              if (
                ((e = e || '') === this.state && !i) ||
                (this.selected && e !== 'select') ||
                !1 === o.enabled ||
                (e && (p || (h && !1 === l.enabled))) ||
                (e && u.states && u.states[e] && !1 === u.states[e].enabled)
              )
                return;
              if (
                ((this.state = e),
                m && (b = s.markerAttribs(this, e)),
                this.graphic && !this.hasMockGraphic)
              ) {
                if (
                  (r && this.graphic.removeClass(`highcharts-point-${r}`),
                  e && this.graphic.addClass(`highcharts-point-${e}`),
                  !g.styledMode)
                ) {
                  (v = s.pointAttribs(this, e)),
                    (S = y(g.options.chart.animation, o.animation));
                  const t = v.opacity;
                  s.options.inactiveOtherPoints &&
                    f(t) &&
                    (this.dataLabels || []).forEach(function (e) {
                      e &&
                        !e.hasClass('highcharts-data-label-hidden') &&
                        (e.animate({ opacity: t }, S),
                        e.connector && e.connector.animate({ opacity: t }, S));
                    }),
                    this.graphic.animate(v, S);
                }
                b &&
                  this.graphic.animate(
                    b,
                    y(g.options.chart.animation, l.animation, n.animation)
                  ),
                  k && k.hide();
              } else
                e &&
                  l &&
                  ((C = u.symbol || s.symbol),
                  k && k.currentSymbol !== C && (k = k.destroy()),
                  b &&
                    (k
                      ? k[i ? 'animate' : 'attr']({ x: b.x, y: b.y })
                      : C &&
                        ((s.stateMarkerGraphic = k =
                          g.renderer
                            .symbol(C, b.x, b.y, b.width, b.height)
                            .add(s.markerGroup)),
                        (k.currentSymbol = C))),
                  !g.styledMode &&
                    k &&
                    this.state !== 'inactive' &&
                    k.attr(s.pointAttribs(this, e))),
                  k &&
                    (k[e && this.isInside ? 'show' : 'hide'](),
                    (k.element.point = this),
                    k.addClass(this.getClassName(), !0));
              const M = o.halo;
              const w = this.graphic || k;
              const T = (w && w.visibility) || 'inherit';
              M && M.size && w && T !== 'hidden' && !this.isCluster
                ? (x || (s.halo = x = g.renderer.path().add(w.parentGroup)),
                  x
                    .show()
                    [i ? 'animate' : 'attr']({ d: this.haloPath(M.size) }),
                  x.attr({
                    class: `highcharts-halo highcharts-color-${y(
                      this.colorIndex,
                      s.colorIndex
                    )}${this.className ? ` ${this.className}` : ''}`,
                    visibility: T,
                    zIndex: -1,
                  }),
                  (x.point = this),
                  g.styledMode ||
                    x.attr(
                      d(
                        {
                          fill: this.color || s.color,
                          'fill-opacity': M.opacity,
                        },
                        t.filterUserAttributes(M.attributes || {})
                      )
                    ))
                : x &&
                  x.point &&
                  x.point.haloPath &&
                  x.animate({ d: x.point.haloPath(0) }, null, x.hide),
                c(this, 'afterSetState', { state: e });
            }

            haloPath(t) {
              const e = this.pos();
              return e
                ? this.series.chart.renderer.symbols.circle(
                    Math.floor(e[0]) - t,
                    e[1] - t,
                    2 * t,
                    2 * t
                  )
                : [];
            }
          }
          return k;
        }
      ),
      i(
        e,
        'Core/Pointer.js',
        [
          e['Core/Color/Color.js'],
          e['Core/Globals.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          let s;
          const { parse: r } = t;
          const { charts: o, composed: a, isTouchDevice: n } = e;
          const {
            addEvent: h,
            attr: l,
            css: d,
            extend: c,
            find: p,
            fireEvent: u,
            isNumber: g,
            isObject: f,
            objectEach: m,
            offset: x,
            pick: y,
            pushUnique: b,
            splat: v,
          } = i;
          class S {
            applyInactiveState(t) {
              let e = [];
              let i;
              (t || []).forEach(function (t) {
                (i = t.series),
                  e.push(i),
                  i.linkedParent && e.push(i.linkedParent),
                  i.linkedSeries && (e = e.concat(i.linkedSeries)),
                  i.navigatorSeries && e.push(i.navigatorSeries);
              }),
                this.chart.series.forEach(function (t) {
                  e.indexOf(t) === -1
                    ? t.setState('inactive', !0)
                    : t.options.inactiveOtherPoints &&
                      t.setAllPointsToState('inactive');
                });
            }

            destroy() {
              const t = this;
              this.eventsToUnbind.forEach((t) => t()),
                (this.eventsToUnbind = []),
                !e.chartCount &&
                  (S.unbindDocumentMouseUp &&
                    (S.unbindDocumentMouseUp = S.unbindDocumentMouseUp()),
                  S.unbindDocumentTouchEnd &&
                    (S.unbindDocumentTouchEnd = S.unbindDocumentTouchEnd())),
                clearInterval(t.tooltipTimeout),
                m(t, function (e, i) {
                  t[i] = void 0;
                });
            }

            getSelectionMarkerAttrs(t, e) {
              const i = {
                args: { chartX: t, chartY: e },
                attrs: {},
                shapeType: 'rect',
              };
              return (
                u(this, 'getSelectionMarkerAttrs', i, (i) => {
                  let s;
                  const { chart: r, zoomHor: o, zoomVert: a } = this;
                  const { mouseDownX: n = 0, mouseDownY: h = 0 } = r;
                  const l = i.attrs;
                  (l.x = r.plotLeft),
                    (l.y = r.plotTop),
                    (l.width = o ? 1 : r.plotWidth),
                    (l.height = a ? 1 : r.plotHeight),
                    o &&
                      ((s = t - n),
                      (l.width = Math.max(1, Math.abs(s))),
                      (l.x = (s > 0 ? 0 : s) + n)),
                    a &&
                      ((s = e - h),
                      (l.height = Math.max(1, Math.abs(s))),
                      (l.y = (s > 0 ? 0 : s) + h));
                }),
                i
              );
            }

            drag(t) {
              const { chart: e } = this;
              const { mouseDownX: i = 0, mouseDownY: s = 0 } = e;
              const {
                panning: o,
                panKey: a,
                selectionMarkerFill: n,
              } = e.options.chart;
              const h = e.plotLeft;
              const l = e.plotTop;
              const d = e.plotWidth;
              const c = e.plotHeight;
              const p = f(o) ? o.enabled : o;
              const u = a && t[`${a}Key`];
              let g = t.chartX;
              let m = t.chartY;
              let x;
              let y = this.selectionMarker;
              if (
                (!y || !y.touch) &&
                (g < h ? (g = h) : g > h + d && (g = h + d),
                m < l ? (m = l) : m > l + c && (m = l + c),
                (this.hasDragged = Math.sqrt((i - g) ** 2 + (s - m) ** 2)),
                this.hasDragged > 10)
              ) {
                x = e.isInsidePlot(i - h, s - l, { visiblePlotOnly: !0 });
                const { shapeType: a, attrs: d } = this.getSelectionMarkerAttrs(
                  g,
                  m
                );
                (e.hasCartesianSeries || e.mapView) &&
                  this.hasZoom &&
                  x &&
                  !u &&
                  !y &&
                  ((this.selectionMarker = y = e.renderer[a]()),
                  y
                    .attr({ class: 'highcharts-selection-marker', zIndex: 7 })
                    .add(),
                  e.styledMode ||
                    y.attr({ fill: n || r('#334eff').setOpacity(0.25).get() })),
                  y && y.attr(d),
                  x && !y && p && e.pan(t, o);
              }
            }

            dragStart(t) {
              const e = this.chart;
              (e.mouseIsDown = t.type),
                (e.cancelClick = !1),
                (e.mouseDownX = t.chartX),
                (e.mouseDownY = t.chartY);
            }

            getSelectionBox(t) {
              const e = { args: { marker: t }, result: t.getBBox() };
              return u(this, 'getSelectionBox', e), e.result;
            }

            drop(t) {
              let e;
              const { chart: i, selectionMarker: s } = this;
              for (const t of i.axes)
                t.isPanning &&
                  ((t.isPanning = !1),
                  (t.options.startOnTick ||
                    t.options.endOnTick ||
                    t.series.some((t) => t.boosted)) &&
                    ((t.forceRedraw = !0),
                    t.setExtremes(t.userMin, t.userMax, !1),
                    (e = !0)));
              if ((e && i.redraw(), s && t)) {
                if (this.hasDragged) {
                  const e = this.getSelectionBox(s);
                  i.transform({
                    axes: i.axes.filter(
                      (t) =>
                        t.zoomEnabled &&
                        ((t.coll === 'xAxis' && this.zoomX) ||
                          (t.coll === 'yAxis' && this.zoomY))
                    ),
                    selection: { originalEvent: t, xAxis: [], yAxis: [], ...e },
                    from: e,
                  });
                }
                g(i.index) && (this.selectionMarker = s.destroy());
              }
              i &&
                g(i.index) &&
                (d(i.container, { cursor: i._cursor }),
                (i.cancelClick = this.hasDragged > 10),
                (i.mouseIsDown = !1),
                (this.hasDragged = 0),
                (this.pinchDown = []));
            }

            findNearestKDPoint(t, e, i) {
              let s;
              return (
                t.forEach(function (t) {
                  const r =
                    !(t.noSharedTooltip && e) &&
                    t.options.findNearestPointBy.indexOf('y') < 0;
                  const o = t.searchPoint(i, r);
                  f(o, !0) &&
                    o.series &&
                    (!f(s, !0) ||
                      (function (t, i) {
                        const s = t.distX - i.distX;
                        const r = t.dist - i.dist;
                        const o =
                          i.series.group?.zIndex - t.series.group?.zIndex;
                        return s !== 0 && e
                          ? s
                          : r !== 0
                            ? r
                            : o !== 0
                              ? o
                              : t.series.index > i.series.index
                                ? -1
                                : 1;
                      })(s, o) > 0) &&
                    (s = o);
                }),
                s
              );
            }

            getChartCoordinatesFromPoint(t, e) {
              const { xAxis: i, yAxis: s } = t.series;
              const r = t.shapeArgs;
              if (i && s) {
                let o = t.clientX ?? t.plotX ?? 0;
                let a = t.plotY || 0;
                return (
                  t.isNode && r && g(r.x) && g(r.y) && ((o = r.x), (a = r.y)),
                  e
                    ? { chartX: s.len + s.pos - a, chartY: i.len + i.pos - o }
                    : { chartX: o + i.pos, chartY: a + s.pos }
                );
              }
              if (r && r.x && r.y) return { chartX: r.x, chartY: r.y };
            }

            getChartPosition() {
              if (this.chartPosition) return this.chartPosition;
              const { container: t } = this.chart;
              const e = x(t);
              this.chartPosition = {
                left: e.left,
                top: e.top,
                scaleX: 1,
                scaleY: 1,
              };
              const { offsetHeight: i, offsetWidth: s } = t;
              return (
                s > 2 &&
                  i > 2 &&
                  ((this.chartPosition.scaleX = e.width / s),
                  (this.chartPosition.scaleY = e.height / i)),
                this.chartPosition
              );
            }

            getCoordinates(t) {
              const e = { xAxis: [], yAxis: [] };
              for (const i of this.chart.axes)
                e[i.isXAxis ? 'xAxis' : 'yAxis'].push({
                  axis: i,
                  value: i.toValue(t[i.horiz ? 'chartX' : 'chartY']),
                });
              return e;
            }

            getHoverData(t, e, i, s, r, o) {
              const a = [];
              const n = function (t) {
                return (
                  t.visible &&
                  !(!r && t.directTouch) &&
                  y(t.options.enableMouseTracking, !0)
                );
              };
              let h = e;
              let l;
              let d = {
                chartX: o ? o.chartX : void 0,
                chartY: o ? o.chartY : void 0,
                shared: r,
              };
              u(this, 'beforeGetHoverData', d),
                (l =
                  h && !h.stickyTracking
                    ? [h]
                    : i.filter((t) => t.stickyTracking && (d.filter || n)(t)));
              const c = (s && t) || !o ? t : this.findNearestKDPoint(l, r, o);
              return (
                (h = c && c.series),
                c &&
                  (r && !h.noSharedTooltip
                    ? (l = i.filter(function (t) {
                        return d.filter
                          ? d.filter(t)
                          : n(t) && !t.noSharedTooltip;
                      })).forEach(function (t) {
                        let e = p(t.points, function (t) {
                          return t.x === c.x && !t.isNull;
                        });
                        f(e) &&
                          (t.boosted && t.boost && (e = t.boost.getPoint(e)),
                          a.push(e));
                      })
                    : a.push(c)),
                u(this, 'afterGetHoverData', (d = { hoverPoint: c })),
                { hoverPoint: d.hoverPoint, hoverSeries: h, hoverPoints: a }
              );
            }

            getPointFromEvent(t) {
              let e = t.target;
              let i;
              for (; e && !i; ) (i = e.point), (e = e.parentNode);
              return i;
            }

            onTrackerMouseOut(t) {
              const e = this.chart;
              const i = t.relatedTarget;
              const s = e.hoverSeries;
              (this.isDirectTouch = !1),
                !s ||
                  !i ||
                  s.stickyTracking ||
                  this.inClass(i, 'highcharts-tooltip') ||
                  (this.inClass(i, `highcharts-series-${s.index}`) &&
                    this.inClass(i, 'highcharts-tracker')) ||
                  s.onMouseOut();
            }

            inClass(t, e) {
              let i = t;
              let s;
              for (; i; ) {
                if ((s = l(i, 'class'))) {
                  if (s.indexOf(e) !== -1) return !0;
                  if (s.indexOf('highcharts-container') !== -1) return !1;
                }
                i = i.parentElement;
              }
            }

            constructor(t, e) {
              (this.hasDragged = 0),
                (this.pointerCaptureEventsToUnbind = []),
                (this.eventsToUnbind = []),
                (this.options = e),
                (this.chart = t),
                (this.runChartClick = !!e.chart.events?.click),
                (this.pinchDown = []),
                this.setDOMEvents(),
                u(this, 'afterInit');
            }

            normalize(t, e) {
              const i = t.touches;
              const s = i
                ? i.length
                  ? i.item(0)
                  : y(i.changedTouches, t.changedTouches)[0]
                : t;
              e || (e = this.getChartPosition());
              let r = s.pageX - e.left;
              let o = s.pageY - e.top;
              return c(t, {
                chartX: Math.round((r /= e.scaleX)),
                chartY: Math.round((o /= e.scaleY)),
              });
            }

            onContainerClick(t) {
              const e = this.chart;
              const i = e.hoverPoint;
              const s = this.normalize(t);
              const r = e.plotLeft;
              const o = e.plotTop;
              !e.cancelClick &&
                (i && this.inClass(s.target, 'highcharts-tracker')
                  ? (u(i.series, 'click', c(s, { point: i })),
                    e.hoverPoint && i.firePointEvent('click', s))
                  : (c(s, this.getCoordinates(s)),
                    e.isInsidePlot(s.chartX - r, s.chartY - o, {
                      visiblePlotOnly: !0,
                    }) && u(e, 'click', s)));
            }

            onContainerMouseDown(t) {
              const i = (1 & (t.buttons || t.button)) == 1;
              (t = this.normalize(t)),
                e.isFirefox && t.button !== 0 && this.onContainerMouseMove(t),
                (void 0 === t.button || i) &&
                  (this.zoomOption(t),
                  i && t.preventDefault?.(),
                  this.dragStart(t));
            }

            onContainerMouseLeave(t) {
              const { pointer: e } = o[y(S.hoverChartIndex, -1)] || {};
              (t = this.normalize(t)),
                this.onContainerMouseMove(t),
                e &&
                  t.relatedTarget &&
                  !this.inClass(t.relatedTarget, 'highcharts-tooltip') &&
                  (e.reset(), (e.chartPosition = void 0));
            }

            onContainerMouseEnter() {
              delete this.chartPosition;
            }

            onContainerMouseMove(t) {
              const e = this.chart;
              const i = e.tooltip;
              const s = this.normalize(t);
              this.setHoverChartIndex(t),
                (e.mouseIsDown === 'mousedown' || this.touchSelect(s)) &&
                  this.drag(s),
                !e.openMenu &&
                  (this.inClass(s.target, 'highcharts-tracker') ||
                    e.isInsidePlot(
                      s.chartX - e.plotLeft,
                      s.chartY - e.plotTop,
                      { visiblePlotOnly: !0 }
                    )) &&
                  !(i && i.shouldStickOnContact(s)) &&
                  (this.inClass(s.target, 'highcharts-no-tooltip')
                    ? this.reset(!1, 0)
                    : this.runPointActions(s));
            }

            onDocumentTouchEnd(t) {
              this.onDocumentMouseUp(t);
            }

            onContainerTouchMove(t) {
              this.touchSelect(t)
                ? this.onContainerMouseMove(t)
                : this.touch(t);
            }

            onContainerTouchStart(t) {
              this.touchSelect(t)
                ? this.onContainerMouseDown(t)
                : (this.zoomOption(t), this.touch(t, !0));
            }

            onDocumentMouseMove(t) {
              const e = this.chart;
              const i = e.tooltip;
              const s = this.chartPosition;
              const r = this.normalize(t, s);
              !s ||
                e.isInsidePlot(r.chartX - e.plotLeft, r.chartY - e.plotTop, {
                  visiblePlotOnly: !0,
                }) ||
                (i && i.shouldStickOnContact(r)) ||
                this.inClass(r.target, 'highcharts-tracker') ||
                this.reset();
            }

            onDocumentMouseUp(t) {
              o[y(S.hoverChartIndex, -1)]?.pointer?.drop(t);
            }

            pinch(t) {
              const e = this;
              const { chart: i, hasZoom: s, lastTouches: r } = e;
              const o = [].map.call(t.touches || [], (t) => e.normalize(t));
              const a = o.length;
              const n =
                a === 1 &&
                ((e.inClass(t.target, 'highcharts-tracker') &&
                  i.runTrackerClick) ||
                  e.runChartClick);
              const h = i.tooltip;
              const l = a === 1 && y(h?.options.followTouchMove, !0);
              a > 1 ? (e.initiated = !0) : l && (e.initiated = !1),
                s &&
                  e.initiated &&
                  !n &&
                  !1 !== t.cancelable &&
                  t.preventDefault(),
                t.type === 'touchstart'
                  ? ((e.pinchDown = o), (e.res = !0))
                  : l
                    ? this.runPointActions(e.normalize(t))
                    : r &&
                      (u(
                        i,
                        'touchpan',
                        { originalEvent: t, touches: o },
                        () => {
                          const e = (t) => {
                            const e = t[0];
                            const i = t[1] || e;
                            return {
                              x: e.chartX,
                              y: e.chartY,
                              width: i.chartX - e.chartX,
                              height: i.chartY - e.chartY,
                            };
                          };
                          i.transform({
                            axes: i.axes.filter(
                              (t) =>
                                t.zoomEnabled &&
                                ((this.zoomHor && t.horiz) ||
                                  (this.zoomVert && !t.horiz))
                            ),
                            to: e(o),
                            from: e(r),
                            trigger: t.type,
                          });
                        }
                      ),
                      e.res && ((e.res = !1), this.reset(!1, 0))),
                (e.lastTouches = o);
            }

            reset(t, e) {
              const i = this.chart;
              const s = i.hoverSeries;
              const r = i.hoverPoint;
              const o = i.hoverPoints;
              const a = i.tooltip;
              const n = a && a.shared ? o : r;
              t &&
                n &&
                v(n).forEach(function (e) {
                  e.series.isCartesian && void 0 === e.plotX && (t = !1);
                }),
                t
                  ? a &&
                    n &&
                    v(n).length &&
                    (a.refresh(n),
                    a.shared && o
                      ? o.forEach(function (t) {
                          t.setState(t.state, !0),
                            t.series.isCartesian &&
                              (t.series.xAxis.crosshair &&
                                t.series.xAxis.drawCrosshair(null, t),
                              t.series.yAxis.crosshair &&
                                t.series.yAxis.drawCrosshair(null, t));
                        })
                      : r &&
                        (r.setState(r.state, !0),
                        i.axes.forEach(function (t) {
                          t.crosshair &&
                            r.series[t.coll] === t &&
                            t.drawCrosshair(null, r);
                        })))
                  : (r && r.onMouseOut(),
                    o &&
                      o.forEach(function (t) {
                        t.setState();
                      }),
                    s && s.onMouseOut(),
                    a && a.hide(e),
                    this.unDocMouseMove &&
                      (this.unDocMouseMove = this.unDocMouseMove()),
                    i.axes.forEach(function (t) {
                      t.hideCrosshair();
                    }),
                    (i.hoverPoints = i.hoverPoint = void 0));
            }

            runPointActions(t, e, i) {
              const s = this.chart;
              const r = s.series;
              const a =
                s.tooltip && s.tooltip.options.enabled ? s.tooltip : void 0;
              const n = !!a && a.shared;
              let l = e || s.hoverPoint;
              let d = (l && l.series) || s.hoverSeries;
              const c =
                (!t || t.type !== 'touchmove') &&
                (!!e || (d && d.directTouch && this.isDirectTouch));
              const u = this.getHoverData(l, d, r, c, n, t);
              (l = u.hoverPoint), (d = u.hoverSeries);
              const g = u.hoverPoints;
              const f =
                d && d.tooltipOptions.followPointer && !d.tooltipOptions.split;
              const m = n && d && !d.noSharedTooltip;
              if (l && (i || l !== s.hoverPoint || (a && a.isHidden))) {
                if (
                  ((s.hoverPoints || []).forEach(function (t) {
                    g.indexOf(t) === -1 && t.setState();
                  }),
                  s.hoverSeries !== d && d.onMouseOver(),
                  this.applyInactiveState(g),
                  (g || []).forEach(function (t) {
                    t.setState('hover');
                  }),
                  s.hoverPoint && s.hoverPoint.firePointEvent('mouseOut'),
                  !l.series)
                )
                  return;
                (s.hoverPoints = g),
                  (s.hoverPoint = l),
                  l.firePointEvent('mouseOver', void 0, () => {
                    a && l && a.refresh(m ? g : l, t);
                  });
              } else if (f && a && !a.isHidden) {
                const e = a.getAnchor([{}], t);
                s.isInsidePlot(e[0], e[1], { visiblePlotOnly: !0 }) &&
                  a.updatePosition({ plotX: e[0], plotY: e[1] });
              }
              this.unDocMouseMove ||
                ((this.unDocMouseMove = h(
                  s.container.ownerDocument,
                  'mousemove',
                  (t) =>
                    o[S.hoverChartIndex ?? -1]?.pointer?.onDocumentMouseMove(t)
                )),
                this.eventsToUnbind.push(this.unDocMouseMove)),
                s.axes.forEach(function (e) {
                  let i;
                  const r = y((e.crosshair || {}).snap, !0);
                  !r ||
                    ((i = s.hoverPoint) && i.series[e.coll] === e) ||
                    (i = p(g, (t) => t.series && t.series[e.coll] === e)),
                    i || !r ? e.drawCrosshair(t, i) : e.hideCrosshair();
                });
            }

            setDOMEvents() {
              const t = this.chart.container;
              const e = t.ownerDocument;
              (t.onmousedown = this.onContainerMouseDown.bind(this)),
                (t.onmousemove = this.onContainerMouseMove.bind(this)),
                (t.onclick = this.onContainerClick.bind(this)),
                this.eventsToUnbind.push(
                  h(t, 'mouseenter', this.onContainerMouseEnter.bind(this)),
                  h(t, 'mouseleave', this.onContainerMouseLeave.bind(this))
                ),
                S.unbindDocumentMouseUp ||
                  (S.unbindDocumentMouseUp = h(
                    e,
                    'mouseup',
                    this.onDocumentMouseUp.bind(this)
                  ));
              let i = this.chart.renderTo.parentElement;
              for (; i && i.tagName !== 'BODY'; )
                this.eventsToUnbind.push(
                  h(i, 'scroll', () => {
                    delete this.chartPosition;
                  })
                ),
                  (i = i.parentElement);
              this.eventsToUnbind.push(
                h(t, 'touchstart', this.onContainerTouchStart.bind(this), {
                  passive: !1,
                }),
                h(t, 'touchmove', this.onContainerTouchMove.bind(this), {
                  passive: !1,
                })
              ),
                S.unbindDocumentTouchEnd ||
                  (S.unbindDocumentTouchEnd = h(
                    e,
                    'touchend',
                    this.onDocumentTouchEnd.bind(this),
                    { passive: !1 }
                  )),
                this.setPointerCapture(),
                h(this.chart, 'redraw', this.setPointerCapture.bind(this));
            }

            setPointerCapture() {
              if (!n) return;
              const t = this.pointerCaptureEventsToUnbind;
              const e = this.chart;
              const i = e.container;
              const s =
                y(e.options.tooltip?.followTouchMove, !0) &&
                e.series.some(
                  (t) => t.options.findNearestPointBy.indexOf('y') > -1
                );
              !this.hasPointerCapture && s
                ? (t.push(
                    h(i, 'pointerdown', (t) => {
                      t.target?.hasPointerCapture(t.pointerId) &&
                        t.target?.releasePointerCapture(t.pointerId);
                    }),
                    h(i, 'pointermove', (t) => {
                      e.pointer?.getPointFromEvent(t)?.onMouseOver(t);
                    })
                  ),
                  e.styledMode || d(i, { 'touch-action': 'none' }),
                  (i.className += ' highcharts-no-touch-action'),
                  (this.hasPointerCapture = !0))
                : this.hasPointerCapture &&
                  !s &&
                  (t.forEach((t) => t()),
                  (t.length = 0),
                  e.styledMode ||
                    d(i, {
                      'touch-action': y(
                        e.options.chart.style?.['touch-action'],
                        'manipulation'
                      ),
                    }),
                  (i.className = i.className.replace(
                    ' highcharts-no-touch-action',
                    ''
                  )),
                  (this.hasPointerCapture = !1));
            }

            setHoverChartIndex(t) {
              const i = this.chart;
              const s = e.charts[y(S.hoverChartIndex, -1)];
              s &&
                s !== i &&
                s.pointer?.onContainerMouseLeave(
                  t || { relatedTarget: i.container }
                ),
                (s && s.mouseIsDown) || (S.hoverChartIndex = i.index);
            }

            touch(t, e) {
              let i;
              const { chart: s, pinchDown: r = [] } = this;
              this.setHoverChartIndex(),
                t.touches.length === 1
                  ? ((t = this.normalize(t)),
                    s.isInsidePlot(
                      t.chartX - s.plotLeft,
                      t.chartY - s.plotTop,
                      { visiblePlotOnly: !0 }
                    ) && !s.openMenu
                      ? (e && this.runPointActions(t),
                        t.type === 'touchmove' &&
                          (i =
                            !!r[0] &&
                            (r[0].chartX - t.chartX) ** 2 +
                              (r[0].chartY - t.chartY) ** 2 >=
                              16),
                        y(i, !0) && this.pinch(t))
                      : e && this.reset())
                  : t.touches.length === 2 && this.pinch(t);
            }

            touchSelect(t) {
              return !!(
                this.chart.zooming.singleTouch &&
                t.touches &&
                t.touches.length === 1
              );
            }

            zoomOption(t) {
              const e = this.chart;
              const i = e.inverted;
              let s = e.zooming.type || '';
              let r;
              let o;
              /touch/.test(t.type) && (s = y(e.zooming.pinchType, s)),
                (this.zoomX = r = /x/.test(s)),
                (this.zoomY = o = /y/.test(s)),
                (this.zoomHor = (r && !i) || (o && i)),
                (this.zoomVert = (o && !i) || (r && i)),
                (this.hasZoom = r || o);
            }
          }
          return (
            ((s = S || (S = {})).compose = function (t) {
              b(a, 'Core.Pointer') &&
                h(t, 'beforeRender', function () {
                  this.pointer = new s(this, this.options);
                });
            }),
            S
          );
        }
      ),
      i(
        e,
        'Core/Legend/Legend.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Templating.js'],
          e['Core/Globals.js'],
          e['Core/Series/Point.js'],
          e['Core/Renderer/RendererUtilities.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o) {
          let a;
          const { animObject: n, setAnimation: h } = t;
          const { format: l } = e;
          const { composed: d, marginNames: c } = i;
          const { distribute: p } = r;
          const {
            addEvent: u,
            createElement: g,
            css: f,
            defined: m,
            discardElement: x,
            find: y,
            fireEvent: b,
            isNumber: v,
            merge: S,
            pick: k,
            pushUnique: C,
            relativeLength: M,
            stableSort: w,
            syncTimeout: T,
          } = o;
          class A {
            constructor(t, e) {
              (this.allItems = []),
                (this.initialItemY = 0),
                (this.itemHeight = 0),
                (this.itemMarginBottom = 0),
                (this.itemMarginTop = 0),
                (this.itemX = 0),
                (this.itemY = 0),
                (this.lastItemY = 0),
                (this.lastLineHeight = 0),
                (this.legendHeight = 0),
                (this.legendWidth = 0),
                (this.maxItemWidth = 0),
                (this.maxLegendWidth = 0),
                (this.offsetWidth = 0),
                (this.padding = 0),
                (this.pages = []),
                (this.symbolHeight = 0),
                (this.symbolWidth = 0),
                (this.titleHeight = 0),
                (this.totalItemWidth = 0),
                (this.widthOption = 0),
                (this.chart = t),
                this.setOptions(e),
                e.enabled &&
                  (this.render(),
                  u(this.chart, 'endResize', function () {
                    this.legend.positionCheckboxes();
                  })),
                u(this.chart, 'render', () => {
                  this.options.enabled &&
                    this.proximate &&
                    (this.proximatePositions(), this.positionItems());
                });
            }

            setOptions(t) {
              const e = k(t.padding, 8);
              (this.options = t),
                this.chart.styledMode ||
                  ((this.itemStyle = t.itemStyle),
                  (this.itemHiddenStyle = S(
                    this.itemStyle,
                    t.itemHiddenStyle
                  ))),
                (this.itemMarginTop = t.itemMarginTop),
                (this.itemMarginBottom = t.itemMarginBottom),
                (this.padding = e),
                (this.initialItemY = e - 5),
                (this.symbolWidth = k(t.symbolWidth, 16)),
                (this.pages = []),
                (this.proximate =
                  t.layout === 'proximate' && !this.chart.inverted),
                (this.baseline = void 0);
            }

            update(t, e) {
              const i = this.chart;
              this.setOptions(S(!0, this.options, t)),
                this.destroy(),
                (i.isDirtyLegend = i.isDirtyBox = !0),
                k(e, !0) && i.redraw(),
                b(this, 'afterUpdate', { redraw: e });
            }

            colorizeItem(t, e) {
              const {
                area: i,
                group: s,
                label: r,
                line: o,
                symbol: a,
              } = t.legendItem || {};
              if (
                (s?.[e ? 'removeClass' : 'addClass'](
                  'highcharts-legend-item-hidden'
                ),
                !this.chart.styledMode)
              ) {
                const { itemHiddenStyle: s = {} } = this;
                const n = s.color;
                const {
                  fillColor: h,
                  fillOpacity: l,
                  lineColor: d,
                  marker: c,
                } = t.options;
                const p = (t) => (
                  !e && (t.fill && (t.fill = n), t.stroke && (t.stroke = n)), t
                );
                r?.css(S(e ? this.itemStyle : s)),
                  o?.attr(p({ stroke: d || t.color })),
                  a &&
                    a.attr(
                      p(c && a.isMarker ? t.pointAttribs() : { fill: t.color })
                    ),
                  i?.attr(
                    p({ fill: h || t.color, 'fill-opacity': h ? 1 : l ?? 0.75 })
                  );
              }
              b(this, 'afterColorizeItem', { item: t, visible: e });
            }

            positionItems() {
              this.allItems.forEach(this.positionItem, this),
                this.chart.isResizing || this.positionCheckboxes();
            }

            positionItem(t) {
              const { group: e, x: i = 0, y: s = 0 } = t.legendItem || {};
              const r = this.options;
              const o = r.symbolPadding;
              const a = !r.rtl;
              const n = t.checkbox;
              if (e && e.element) {
                const r = {
                  translateX: a ? i : this.legendWidth - i - 2 * o - 4,
                  translateY: s,
                };
                e[m(e.translateY) ? 'animate' : 'attr'](r, void 0, () => {
                  b(this, 'afterPositionItem', { item: t });
                });
              }
              n && ((n.x = i), (n.y = s));
            }

            destroyItem(t) {
              const e = t.checkbox;
              const i = t.legendItem || {};
              for (const t of ['group', 'label', 'line', 'symbol'])
                i[t] && (i[t] = i[t].destroy());
              e && x(e), (t.legendItem = void 0);
            }

            destroy() {
              for (const t of this.getAllItems()) this.destroyItem(t);
              for (const t of [
                'clipRect',
                'up',
                'down',
                'pager',
                'nav',
                'box',
                'title',
                'group',
              ])
                this[t] && (this[t] = this[t].destroy());
              this.display = null;
            }

            positionCheckboxes() {
              let t;
              const e = this.group && this.group.alignAttr;
              const i = this.clipHeight || this.legendHeight;
              const s = this.titleHeight;
              e &&
                ((t = e.translateY),
                this.allItems.forEach(function (r) {
                  let o;
                  const a = r.checkbox;
                  a &&
                    ((o = t + s + a.y + (this.scrollOffset || 0) + 3),
                    f(a, {
                      left: `${e.translateX + r.checkboxOffset + a.x - 20}px`,
                      top: `${o}px`,
                      display:
                        this.proximate || (o > t - 6 && o < t + i - 6)
                          ? ''
                          : 'none',
                    }));
                }, this));
            }

            renderTitle() {
              const t = this.options;
              const e = this.padding;
              const i = t.title;
              let s;
              let r = 0;
              i.text &&
                (this.title ||
                  ((this.title = this.chart.renderer
                    .label(
                      i.text,
                      e - 3,
                      e - 4,
                      void 0,
                      void 0,
                      void 0,
                      t.useHTML,
                      void 0,
                      'legend-title'
                    )
                    .attr({ zIndex: 1 })),
                  this.chart.styledMode || this.title.css(i.style),
                  this.title.add(this.group)),
                i.width ||
                  this.title.css({ width: `${this.maxLegendWidth}px` }),
                (r = (s = this.title.getBBox()).height),
                (this.offsetWidth = s.width),
                this.contentGroup.attr({ translateY: r })),
                (this.titleHeight = r);
            }

            setText(t) {
              const e = this.options;
              t.legendItem.label.attr({
                text: e.labelFormat
                  ? l(e.labelFormat, t, this.chart)
                  : e.labelFormatter.call(t),
              });
            }

            renderItem(t) {
              const e = (t.legendItem = t.legendItem || {});
              const i = this.chart;
              const s = i.renderer;
              const r = this.options;
              const o = r.layout === 'horizontal';
              const a = this.symbolWidth;
              const n = r.symbolPadding || 0;
              const h = this.itemStyle;
              const l = this.itemHiddenStyle;
              const d = o ? k(r.itemDistance, 20) : 0;
              const c = !r.rtl;
              const p = !t.series;
              const u = !p && t.series.drawLegendSymbol ? t.series : t;
              const g = u.options;
              const f = !!this.createCheckboxForItem && g && g.showCheckbox;
              const m = r.useHTML;
              const x = t.options.className;
              let y = e.label;
              let b = a + n + d + (f ? 20 : 0);
              !y &&
                ((e.group = s
                  .g('legend-item')
                  .addClass(
                    `highcharts-${u.type}-series highcharts-color-${
                      t.colorIndex
                    }${
                      x ? ` ${x}` : ''
                    }${p ? ` highcharts-series-${t.index}` : ''}`
                  )
                  .attr({ zIndex: 1 })
                  .add(this.scrollGroup)),
                (e.label = y =
                  s.text('', c ? a + n : -n, this.baseline || 0, m)),
                i.styledMode || y.css(S(t.visible ? h : l)),
                y.attr({ align: c ? 'left' : 'right', zIndex: 2 }).add(e.group),
                !this.baseline &&
                  ((this.fontMetrics = s.fontMetrics(y)),
                  (this.baseline = this.fontMetrics.f + 3 + this.itemMarginTop),
                  y.attr('y', this.baseline),
                  (this.symbolHeight = k(r.symbolHeight, this.fontMetrics.f)),
                  r.squareSymbol &&
                    ((this.symbolWidth = k(
                      r.symbolWidth,
                      Math.max(this.symbolHeight, 16)
                    )),
                    (b = this.symbolWidth + n + d + (f ? 20 : 0)),
                    c && y.attr('x', this.symbolWidth + n))),
                u.drawLegendSymbol(this, t),
                this.setItemEvents && this.setItemEvents(t, y, m)),
                f &&
                  !t.checkbox &&
                  this.createCheckboxForItem &&
                  this.createCheckboxForItem(t),
                this.colorizeItem(t, t.visible),
                (i.styledMode || !h.width) &&
                  y.css({
                    width: `${
                      (r.itemWidth || this.widthOption || i.spacingBox.width) -
                      b
                    }px`,
                  }),
                this.setText(t);
              const v = y.getBBox();
              const C = (this.fontMetrics && this.fontMetrics.h) || 0;
              (t.itemWidth = t.checkboxOffset =
                r.itemWidth || e.labelWidth || v.width + b),
                (this.maxItemWidth = Math.max(this.maxItemWidth, t.itemWidth)),
                (this.totalItemWidth += t.itemWidth),
                (this.itemHeight = t.itemHeight =
                  Math.round(
                    e.labelHeight || (v.height > 1.5 * C ? v.height : C)
                  ));
            }

            layoutItem(t) {
              const e = this.options;
              const i = this.padding;
              const s = e.layout === 'horizontal';
              const r = t.itemHeight;
              const o = this.itemMarginBottom;
              const a = this.itemMarginTop;
              const n = s ? k(e.itemDistance, 20) : 0;
              const h = this.maxLegendWidth;
              const l =
                e.alignColumns && this.totalItemWidth > h
                  ? this.maxItemWidth
                  : t.itemWidth;
              const d = t.legendItem || {};
              s &&
                this.itemX - i + l > h &&
                ((this.itemX = i),
                this.lastLineHeight &&
                  (this.itemY += a + this.lastLineHeight + o),
                (this.lastLineHeight = 0)),
                (this.lastItemY = a + this.itemY + o),
                (this.lastLineHeight = Math.max(r, this.lastLineHeight)),
                (d.x = this.itemX),
                (d.y = this.itemY),
                s
                  ? (this.itemX += l)
                  : ((this.itemY += a + r + o), (this.lastLineHeight = r)),
                (this.offsetWidth =
                  this.widthOption ||
                  Math.max(
                    (s ? this.itemX - i - (t.checkbox ? 0 : n) : l) + i,
                    this.offsetWidth
                  ));
            }

            getAllItems() {
              let t = [];
              return (
                this.chart.series.forEach(function (e) {
                  const i = e && e.options;
                  e &&
                    k(i.showInLegend, !m(i.linkedTo) && void 0, !0) &&
                    (t = t.concat(
                      (e.legendItem || {}).labels ||
                        (i.legendType === 'point' ? e.data : e)
                    ));
                }),
                b(this, 'afterGetAllItems', { allItems: t }),
                t
              );
            }

            getAlignment() {
              const t = this.options;
              return this.proximate
                ? `${t.align.charAt(0)}tv`
                : t.floating
                  ? ''
                  : t.align.charAt(0) +
                    t.verticalAlign.charAt(0) +
                    t.layout.charAt(0);
            }

            adjustMargins(t, e) {
              const i = this.chart;
              const s = this.options;
              const r = this.getAlignment();
              r &&
                [
                  /(lth|ct|rth)/,
                  /(rtv|rm|rbv)/,
                  /(rbh|cb|lbh)/,
                  /(lbv|lm|ltv)/,
                ].forEach(function (o, a) {
                  o.test(r) &&
                    !m(t[a]) &&
                    (i[c[a]] = Math.max(
                      i[c[a]],
                      i.legend[(a + 1) % 2 ? 'legendHeight' : 'legendWidth'] +
                        [1, -1, -1, 1][a] * s[a % 2 ? 'x' : 'y'] +
                        k(s.margin, 12) +
                        e[a] +
                        (i.titleOffset[a] || 0)
                    ));
                });
            }

            proximatePositions() {
              let t;
              const e = this.chart;
              const i = [];
              const s = this.options.align === 'left';
              for (const r of (this.allItems.forEach(function (t) {
                let r;
                let o;
                let a = s;
                let n;
                let h;
                t.yAxis &&
                  (t.xAxis.options.reversed && (a = !a),
                  t.points &&
                    (r = y(
                      a ? t.points : t.points.slice(0).reverse(),
                      function (t) {
                        return v(t.plotY);
                      }
                    )),
                  (o =
                    this.itemMarginTop +
                    t.legendItem.label.getBBox().height +
                    this.itemMarginBottom),
                  (h = t.yAxis.top - e.plotTop),
                  (n = t.visible
                    ? (r ? r.plotY : t.yAxis.height) + (h - 0.3 * o)
                    : h + t.yAxis.height),
                  i.push({ target: n, size: o, item: t }));
              }, this),
              p(i, e.plotHeight)))
                (t = r.item.legendItem || {}),
                  v(r.pos) && (t.y = e.plotTop - e.spacing[0] + r.pos);
            }

            render() {
              const t = this.chart;
              const e = t.renderer;
              const i = this.options;
              const s = this.padding;
              const r = this.getAllItems();
              let o;
              let a;
              let n;
              let h = this.group;
              let l;
              let d = this.box;
              (this.itemX = s),
                (this.itemY = this.initialItemY),
                (this.offsetWidth = 0),
                (this.lastItemY = 0),
                (this.widthOption = M(i.width, t.spacingBox.width - s)),
                (l = t.spacingBox.width - 2 * s - i.x),
                ['rm', 'lm'].indexOf(this.getAlignment().substring(0, 2)) >
                  -1 && (l /= 2),
                (this.maxLegendWidth = this.widthOption || l),
                h ||
                  ((this.group = h =
                    e
                      .g('legend')
                      .addClass(i.className || '')
                      .attr({ zIndex: 7 })
                      .add()),
                  (this.contentGroup = e.g().attr({ zIndex: 1 }).add(h)),
                  (this.scrollGroup = e.g().add(this.contentGroup))),
                this.renderTitle(),
                w(
                  r,
                  (t, e) =>
                    ((t.options && t.options.legendIndex) || 0) -
                    ((e.options && e.options.legendIndex) || 0)
                ),
                i.reversed && r.reverse(),
                (this.allItems = r),
                (this.display = o = !!r.length),
                (this.lastLineHeight = 0),
                (this.maxItemWidth = 0),
                (this.totalItemWidth = 0),
                (this.itemHeight = 0),
                r.forEach(this.renderItem, this),
                r.forEach(this.layoutItem, this),
                (a = (this.widthOption || this.offsetWidth) + s),
                (n = this.lastItemY + this.lastLineHeight + this.titleHeight),
                (n = this.handleOverflow(n) + s),
                d ||
                  (this.box = d =
                    e
                      .rect()
                      .addClass('highcharts-legend-box')
                      .attr({ r: i.borderRadius })
                      .add(h)),
                t.styledMode ||
                  d
                    .attr({
                      stroke: i.borderColor,
                      'stroke-width': i.borderWidth || 0,
                      fill: i.backgroundColor || 'none',
                    })
                    .shadow(i.shadow),
                a > 0 &&
                  n > 0 &&
                  d[d.placed ? 'animate' : 'attr'](
                    d.crisp.call(
                      {},
                      { x: 0, y: 0, width: a, height: n },
                      d.strokeWidth()
                    )
                  ),
                h[o ? 'show' : 'hide'](),
                t.styledMode && h.getStyle('display') === 'none' && (a = n = 0),
                (this.legendWidth = a),
                (this.legendHeight = n),
                o && this.align(),
                this.proximate || this.positionItems(),
                b(this, 'afterRender');
            }

            align(t = this.chart.spacingBox) {
              const e = this.chart;
              const i = this.options;
              let s = t.y;
              /(lth|ct|rth)/.test(this.getAlignment()) && e.titleOffset[0] > 0
                ? (s += e.titleOffset[0])
                : /(lbh|cb|rbh)/.test(this.getAlignment()) &&
                  e.titleOffset[2] > 0 &&
                  (s -= e.titleOffset[2]),
                s !== t.y && (t = S(t, { y: s })),
                e.hasRendered || (this.group.placed = !1),
                this.group.align(
                  S(i, {
                    width: this.legendWidth,
                    height: this.legendHeight,
                    verticalAlign: this.proximate ? 'top' : i.verticalAlign,
                  }),
                  !0,
                  t
                );
            }

            handleOverflow(t) {
              const e = this;
              const i = this.chart;
              const s = i.renderer;
              const r = this.options;
              const o = r.y;
              const a = r.verticalAlign === 'top';
              const n = this.padding;
              const h = r.maxHeight;
              const l = r.navigation;
              const d = k(l.animation, !0);
              const c = l.arrowSize || 12;
              const p = this.pages;
              const u = this.allItems;
              const g = function (t) {
                typeof t === 'number'
                  ? S.attr({ height: t })
                  : S && ((e.clipRect = S.destroy()), e.contentGroup.clip()),
                  e.contentGroup.div &&
                    (e.contentGroup.div.style.clip = t
                      ? `rect(${n}px,9999px,${n + t}px,0)`
                      : 'auto');
              };
              const f = function (t) {
                return (
                  (e[t] = s
                    .circle(0, 0, 1.3 * c)
                    .translate(c / 2, c / 2)
                    .add(v)),
                  i.styledMode || e[t].attr('fill', 'rgba(0,0,0,0.0001)'),
                  e[t]
                );
              };
              let m;
              let x;
              let y;
              let b = i.spacingBox.height + (a ? -o : o) - n;
              let v = this.nav;
              let S = this.clipRect;
              return (
                r.layout !== 'horizontal' ||
                  r.verticalAlign === 'middle' ||
                  r.floating ||
                  (b /= 2),
                h && (b = Math.min(b, h)),
                (p.length = 0),
                t && b > 0 && t > b && !1 !== l.enabled
                  ? ((this.clipHeight = m =
                      Math.max(b - 20 - this.titleHeight - n, 0)),
                    (this.currentPage = k(this.currentPage, 1)),
                    (this.fullHeight = t),
                    u.forEach((t, e) => {
                      const i = (y = t.legendItem || {}).y || 0;
                      const s = Math.round(y.label.getBBox().height);
                      let r = p.length;
                      (!r || (i - p[r - 1] > m && (x || i) !== p[r - 1])) &&
                        (p.push(x || i), r++),
                        (y.pageIx = r - 1),
                        x && ((u[e - 1].legendItem || {}).pageIx = r - 1),
                        e === u.length - 1 &&
                          i + s - p[r - 1] > m &&
                          i > p[r - 1] &&
                          (p.push(i), (y.pageIx = r)),
                        i !== x && (x = i);
                    }),
                    S ||
                      ((S = e.clipRect = s.clipRect(0, n - 2, 9999, 0)),
                      e.contentGroup.clip(S)),
                    g(m),
                    v ||
                      ((this.nav = v =
                        s.g().attr({ zIndex: 1 }).add(this.group)),
                      (this.up = s.symbol('triangle', 0, 0, c, c).add(v)),
                      f('upTracker').on('click', function () {
                        e.scroll(-1, d);
                      }),
                      (this.pager = s
                        .text('', 15, 10)
                        .addClass('highcharts-legend-navigation')),
                      !i.styledMode && l.style && this.pager.css(l.style),
                      this.pager.add(v),
                      (this.down = s
                        .symbol('triangle-down', 0, 0, c, c)
                        .add(v)),
                      f('downTracker').on('click', function () {
                        e.scroll(1, d);
                      })),
                    e.scroll(0),
                    (t = b))
                  : v &&
                    (g(),
                    (this.nav = v.destroy()),
                    this.scrollGroup.attr({ translateY: 1 }),
                    (this.clipHeight = 0)),
                t
              );
            }

            scroll(t, e) {
              const i = this.chart;
              const s = this.pages;
              const r = s.length;
              const o = this.clipHeight;
              const a = this.options.navigation;
              const l = this.pager;
              const d = this.padding;
              let c = this.currentPage + t;
              c > r && (c = r),
                c > 0 &&
                  (void 0 !== e && h(e, i),
                  this.nav.attr({
                    translateX: d,
                    translateY: o + this.padding + 7 + this.titleHeight,
                    visibility: 'inherit',
                  }),
                  [this.up, this.upTracker].forEach(function (t) {
                    t.attr({
                      class:
                        c === 1
                          ? 'highcharts-legend-nav-inactive'
                          : 'highcharts-legend-nav-active',
                    });
                  }),
                  l.attr({ text: `${c}/${r}` }),
                  [this.down, this.downTracker].forEach(function (t) {
                    t.attr({
                      x: 18 + this.pager.getBBox().width,
                      class:
                        c === r
                          ? 'highcharts-legend-nav-inactive'
                          : 'highcharts-legend-nav-active',
                    });
                  }, this),
                  i.styledMode ||
                    (this.up.attr({
                      fill: c === 1 ? a.inactiveColor : a.activeColor,
                    }),
                    this.upTracker.css({
                      cursor: c === 1 ? 'default' : 'pointer',
                    }),
                    this.down.attr({
                      fill: c === r ? a.inactiveColor : a.activeColor,
                    }),
                    this.downTracker.css({
                      cursor: c === r ? 'default' : 'pointer',
                    })),
                  (this.scrollOffset = -s[c - 1] + this.initialItemY),
                  this.scrollGroup.animate({ translateY: this.scrollOffset }),
                  (this.currentPage = c),
                  this.positionCheckboxes(),
                  T(
                    () => {
                      b(this, 'afterScroll', { currentPage: c });
                    },
                    n(k(e, i.renderer.globalAnimation, !0)).duration
                  ));
            }

            setItemEvents(t, e, i) {
              const r = this;
              const o = t.legendItem || {};
              const a = r.chart.renderer.boxWrapper;
              const n = t instanceof s;
              const h = `highcharts-legend-${n ? 'point' : 'series'}-active`;
              const l = r.chart.styledMode;
              const d = i ? [e, o.symbol] : [o.group];
              const c = (e) => {
                r.allItems.forEach((i) => {
                  t !== i &&
                    [i].concat(i.linkedSeries || []).forEach((t) => {
                      t.setState(e, !n);
                    });
                });
              };
              for (const i of d)
                i &&
                  i
                    .on('mouseover', function () {
                      t.visible && c('inactive'),
                        t.setState('hover'),
                        t.visible && a.addClass(h),
                        l || e.css(r.options.itemHoverStyle);
                    })
                    .on('mouseout', function () {
                      r.chart.styledMode ||
                        e.css(S(t.visible ? r.itemStyle : r.itemHiddenStyle)),
                        c(''),
                        a.removeClass(h),
                        t.setState();
                    })
                    .on('click', function (e) {
                      const i = 'legendItemClick';
                      const s = function () {
                        t.setVisible && t.setVisible(),
                          c(t.visible ? 'inactive' : '');
                      };
                      a.removeClass(h),
                        (e = { browserEvent: e }),
                        t.firePointEvent
                          ? t.firePointEvent(i, e, s)
                          : b(t, i, e, s);
                    });
            }

            createCheckboxForItem(t) {
              (t.checkbox = g(
                'input',
                {
                  type: 'checkbox',
                  className: 'highcharts-legend-checkbox',
                  checked: t.selected,
                  defaultChecked: t.selected,
                },
                this.options.itemCheckboxStyle,
                this.chart.container
              )),
                u(t.checkbox, 'click', function (e) {
                  const i = e.target;
                  b(
                    t.series || t,
                    'checkboxClick',
                    { checked: i.checked, item: t },
                    function () {
                      t.select();
                    }
                  );
                });
            }
          }
          return (
            ((a = A || (A = {})).compose = function (t) {
              C(d, 'Core.Legend') &&
                u(t, 'beforeMargins', function () {
                  this.legend = new a(this, this.options.legend);
                });
            }),
            A
          );
        }
      ),
      i(
        e,
        'Core/Legend/LegendSymbol.js',
        [e['Core/Utilities.js']],
        function (t) {
          let e;
          const { extend: i, merge: s, pick: r } = t;
          return (
            (function (t) {
              function e(t, e, o) {
                const a = (this.legendItem = this.legendItem || {});
                const { chart: n, options: h } = this;
                const { baseline: l = 0, symbolWidth: d, symbolHeight: c } = t;
                const p = this.symbol || 'circle';
                const u = c / 2;
                const g = n.renderer;
                const f = a.group;
                const m = l - Math.round(c * (o ? 0.4 : 0.3));
                const x = {};
                let y;
                let b = h.marker;
                let v = 0;
                if (
                  (n.styledMode ||
                    ((x['stroke-width'] = Math.min(h.lineWidth || 0, 24)),
                    h.dashStyle
                      ? (x.dashstyle = h.dashStyle)
                      : h.linecap === 'square' ||
                        (x['stroke-linecap'] = 'round')),
                  (a.line = g
                    .path()
                    .addClass('highcharts-graph')
                    .attr(x)
                    .add(f)),
                  o && (a.area = g.path().addClass('highcharts-area').add(f)),
                  x['stroke-linecap'] &&
                    (v = Math.min(a.line.strokeWidth(), d) / 2),
                  d)
                ) {
                  const t = [
                    ['M', v, m],
                    ['L', d - v, m],
                  ];
                  a.line.attr({ d: t }),
                    a.area?.attr({ d: [...t, ['L', d - v, l], ['L', v, l]] });
                }
                if (b && !1 !== b.enabled && d) {
                  let t = Math.min(r(b.radius, u), u);
                  p.indexOf('url') === 0 &&
                    ((b = s(b, { width: c, height: c })), (t = 0)),
                    (a.symbol = y =
                      g
                        .symbol(
                          p,
                          d / 2 - t,
                          m - t,
                          2 * t,
                          2 * t,
                          i({ context: 'legend' }, b)
                        )
                        .addClass('highcharts-point')
                        .add(f)),
                    (y.isMarker = !0);
                }
              }
              (t.areaMarker = function (t, i) {
                e.call(this, t, i, !0);
              }),
                (t.lineMarker = e),
                (t.rectangle = function (t, e) {
                  const i = e.legendItem || {};
                  const s = t.options;
                  const o = t.symbolHeight;
                  const a = s.squareSymbol;
                  const n = a ? o : t.symbolWidth;
                  i.symbol = this.chart.renderer
                    .rect(
                      a ? (t.symbolWidth - o) / 2 : 0,
                      t.baseline - o + 1,
                      n,
                      o,
                      r(t.options.symbolRadius, o / 2)
                    )
                    .addClass('highcharts-point')
                    .attr({ zIndex: 3 })
                    .add(i.group);
                });
            })(e || (e = {})),
            e
          );
        }
      ),
      i(e, 'Core/Series/SeriesDefaults.js', [], function () {
        return {
          lineWidth: 2,
          allowPointSelect: !1,
          crisp: !0,
          showCheckbox: !1,
          animation: { duration: 1e3 },
          enableMouseTracking: !0,
          events: {},
          marker: {
            enabledThreshold: 2,
            lineColor: '#ffffff',
            lineWidth: 0,
            radius: 4,
            states: {
              normal: { animation: !0 },
              hover: {
                animation: { duration: 150 },
                enabled: !0,
                radiusPlus: 2,
                lineWidthPlus: 1,
              },
              select: {
                fillColor: '#cccccc',
                lineColor: '#000000',
                lineWidth: 2,
              },
            },
          },
          point: { events: {} },
          dataLabels: {
            animation: {},
            align: 'center',
            borderWidth: 0,
            defer: !0,
            formatter() {
              const { numberFormatter: t } = this.series.chart;
              return typeof this.y !== 'number' ? '' : t(this.y, -1);
            },
            padding: 5,
            style: {
              fontSize: '0.7em',
              fontWeight: 'bold',
              color: 'contrast',
              textOutline: '1px contrast',
            },
            verticalAlign: 'bottom',
            x: 0,
            y: 0,
          },
          cropThreshold: 300,
          opacity: 1,
          pointRange: 0,
          softThreshold: !0,
          states: {
            normal: { animation: !0 },
            hover: {
              animation: { duration: 150 },
              lineWidthPlus: 1,
              marker: {},
              halo: { size: 10, opacity: 0.25 },
            },
            select: { animation: { duration: 0 } },
            inactive: { animation: { duration: 150 }, opacity: 0.2 },
          },
          stickyTracking: !0,
          turboThreshold: 1e3,
          findNearestPointBy: 'x',
        };
      }),
      i(
        e,
        'Core/Series/SeriesRegistry.js',
        [
          e['Core/Globals.js'],
          e['Core/Defaults.js'],
          e['Core/Series/Point.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s) {
          let r;
          const { defaultOptions: o } = e;
          const { extend: a, extendClass: n, merge: h } = s;
          return (
            (function (e) {
              function s(t, s) {
                const r = o.plotOptions || {};
                const a = s.defaultOptions;
                const n = s.prototype;
                return (
                  (n.type = t),
                  n.pointClass || (n.pointClass = i),
                  !e.seriesTypes[t] &&
                    (a && (r[t] = a), (e.seriesTypes[t] = s), !0)
                );
              }
              (e.seriesTypes = t.seriesTypes),
                (e.registerSeriesType = s),
                (e.seriesType = function (t, r, l, d, c) {
                  const p = o.plotOptions || {};
                  if (
                    ((r = r || ''),
                    (p[t] = h(p[r], l)),
                    delete e.seriesTypes[t],
                    s(t, n(e.seriesTypes[r] || function () {}, d)),
                    (e.seriesTypes[t].prototype.type = t),
                    c)
                  ) {
                    class s extends i {}
                    a(s.prototype, c),
                      (e.seriesTypes[t].prototype.pointClass = s);
                  }
                  return e.seriesTypes[t];
                });
            })(r || (r = {})),
            r
          );
        }
      ),
      i(
        e,
        'Core/Series/Series.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Defaults.js'],
          e['Core/Foundation.js'],
          e['Core/Globals.js'],
          e['Core/Legend/LegendSymbol.js'],
          e['Core/Series/Point.js'],
          e['Core/Series/SeriesDefaults.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Renderer/SVG/SVGElement.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o, a, n, h, l) {
          const { animObject: d, setAnimation: c } = t;
          const { defaultOptions: p } = e;
          const { registerEventOptions: u } = i;
          const { svg: g, win: f } = s;
          const { seriesTypes: m } = n;
          const {
            arrayMax: x,
            arrayMin: y,
            clamp: b,
            correctFloat: v,
            defined: S,
            destroyObjectProperties: k,
            diffObjects: C,
            erase: M,
            error: w,
            extend: T,
            find: A,
            fireEvent: P,
            getClosestDistance: L,
            getNestedProperty: O,
            insertItem: D,
            isArray: E,
            isNumber: I,
            isString: j,
            merge: B,
            objectEach: R,
            pick: z,
            removeEvent: N,
            splat: W,
            syncTimeout: G,
          } = l;
          class H {
            constructor() {
              this.zoneAxis = 'y';
            }

            init(t, e) {
              let i;
              P(this, 'init', { options: e });
              const s = this;
              const r = t.series;
              (this.eventsToUnbind = []),
                (s.chart = t),
                (s.options = s.setOptions(e));
              const o = s.options;
              const a = !1 !== o.visible;
              (s.linkedSeries = []),
                s.bindAxes(),
                T(s, {
                  name: o.name,
                  state: '',
                  visible: a,
                  selected: !0 === o.selected,
                }),
                u(this, o);
              const n = o.events;
              ((n && n.click) ||
                (o.point && o.point.events && o.point.events.click) ||
                o.allowPointSelect) &&
                (t.runTrackerClick = !0),
                s.getColor(),
                s.getSymbol(),
                s.parallelArrays.forEach(function (t) {
                  s[`${t}Data`] || (s[`${t}Data`] = []);
                }),
                s.isCartesian && (t.hasCartesianSeries = !0),
                r.length && (i = r[r.length - 1]),
                (s._i = z(i && i._i, -1) + 1),
                (s.opacity = s.options.opacity),
                t.orderItems('series', D(this, r)),
                o.dataSorting && o.dataSorting.enabled
                  ? s.setDataSortingOptions()
                  : s.points || s.data || s.setData(o.data, !1),
                P(this, 'afterInit');
            }

            is(t) {
              return m[t] && this instanceof m[t];
            }

            bindAxes() {
              let t;
              const e = this;
              const i = e.options;
              const s = e.chart;
              P(this, 'bindAxes', null, function () {
                (e.axisTypes || []).forEach(function (r) {
                  (s[r] || []).forEach(function (s) {
                    (t = s.options),
                      (z(i[r], 0) === s.index ||
                        (void 0 !== i[r] && i[r] === t.id)) &&
                        (D(e, s.series), (e[r] = s), (s.isDirty = !0));
                  }),
                    e[r] || e.optionalAxis === r || w(18, !0, s);
                });
              }),
                P(this, 'afterBindAxes');
            }

            updateParallelArrays(t, e, i) {
              const s = t.series;
              const r = I(e)
                ? function (i) {
                    const r = i === 'y' && s.toYData ? s.toYData(t) : t[i];
                    s[`${i}Data`][e] = r;
                  }
                : function (t) {
                    Array.prototype[e].apply(s[`${t}Data`], i);
                  };
              s.parallelArrays.forEach(r);
            }

            hasData() {
              return (
                (this.visible &&
                  void 0 !== this.dataMax &&
                  void 0 !== this.dataMin) ||
                (this.visible && this.yData && this.yData.length > 0)
              );
            }

            hasMarkerChanged(t, e) {
              const i = t.marker;
              const s = e.marker || {};
              return (
                i &&
                ((s.enabled && !i.enabled) ||
                  s.symbol !== i.symbol ||
                  s.height !== i.height ||
                  s.width !== i.width)
              );
            }

            autoIncrement(t) {
              const e = this.options;
              const i = e.pointIntervalUnit;
              const s = e.relativeXValue;
              const r = this.chart.time;
              let o = this.xIncrement;
              let a;
              let n;
              return ((o = z(o, e.pointStart, 0)),
              (this.pointInterval = n =
                z(this.pointInterval, e.pointInterval, 1)),
              s && I(t) && (n *= t),
              i &&
                ((a = new r.Date(o)),
                i === 'day'
                  ? r.set('Date', a, r.get('Date', a) + n)
                  : i === 'month'
                    ? r.set('Month', a, r.get('Month', a) + n)
                    : i === 'year' &&
                      r.set('FullYear', a, r.get('FullYear', a) + n),
                (n = a.getTime() - o)),
              s && I(t))
                ? o + n
                : ((this.xIncrement = o + n), o);
            }

            setDataSortingOptions() {
              const t = this.options;
              T(this, {
                requireSorting: !1,
                sorted: !1,
                enabledDataSorting: !0,
                allowDG: !1,
              }),
                S(t.pointRange) || (t.pointRange = 1);
            }

            setOptions(t) {
              let e;
              const i = this.chart;
              const s = i.options.plotOptions;
              const r = i.userOptions || {};
              const o = B(t);
              const a = i.styledMode;
              const n = { plotOptions: s, userOptions: o };
              P(this, 'setOptions', n);
              const h = n.plotOptions[this.type];
              const l = r.plotOptions || {};
              const d = l.series || {};
              const c = p.plotOptions[this.type] || {};
              const u = l[this.type] || {};
              this.userOptions = n.userOptions;
              const g = B(h, s.series, u, o);
              (this.tooltipOptions = B(
                p.tooltip,
                p.plotOptions.series?.tooltip,
                c?.tooltip,
                i.userOptions.tooltip,
                l.series?.tooltip,
                u.tooltip,
                o.tooltip
              )),
                (this.stickyTracking = z(
                  o.stickyTracking,
                  u.stickyTracking,
                  d.stickyTracking,
                  (!!this.tooltipOptions.shared && !this.noSharedTooltip) ||
                    g.stickyTracking
                )),
                h.marker === null && delete g.marker,
                (this.zoneAxis = g.zoneAxis || 'y');
              const f = (this.zones = (g.zones || []).map((t) => ({ ...t })));
              return (
                (g.negativeColor || g.negativeFillColor) &&
                  !g.zones &&
                  ((e = {
                    value: g[`${this.zoneAxis}Threshold`] || g.threshold || 0,
                    className: 'highcharts-negative',
                  }),
                  a ||
                    ((e.color = g.negativeColor),
                    (e.fillColor = g.negativeFillColor)),
                  f.push(e)),
                f.length &&
                  S(f[f.length - 1].value) &&
                  f.push(
                    a ? {} : { color: this.color, fillColor: this.fillColor }
                  ),
                P(this, 'afterSetOptions', { options: g }),
                g
              );
            }

            getName() {
              return z(this.options.name, `Series ${this.index + 1}`);
            }

            getCyclic(t, e, i) {
              let s;
              let r;
              const o = this.chart;
              const a = `${t}Index`;
              const n = `${t}Counter`;
              const h = i?.length || o.options.chart.colorCount;
              !e &&
                (S(
                  (r = z(
                    t === 'color' ? this.options.colorIndex : void 0,
                    this[a]
                  ))
                )
                  ? (s = r)
                  : (o.series.length || (o[n] = 0),
                    (s = o[n] % h),
                    (o[n] += 1)),
                i && (e = i[s])),
                void 0 !== s && (this[a] = s),
                (this[t] = e);
            }

            getColor() {
              this.chart.styledMode
                ? this.getCyclic('color')
                : this.options.colorByPoint
                  ? (this.color = '#cccccc')
                  : this.getCyclic(
                      'color',
                      this.options.color || p.plotOptions[this.type].color,
                      this.chart.options.colors
                    );
            }

            getPointsCollection() {
              return (this.hasGroupedData ? this.points : this.data) || [];
            }

            getSymbol() {
              const t = this.options.marker;
              this.getCyclic('symbol', t.symbol, this.chart.options.symbols);
            }

            findPointIndex(t, e) {
              let i;
              let s;
              let r;
              const a = t.id;
              const n = t.x;
              const h = this.points;
              const l = this.options.dataSorting;
              if (a) {
                const t = this.chart.get(a);
                t instanceof o && (i = t);
              } else if (
                this.linkedParent ||
                this.enabledDataSorting ||
                this.options.relativeXValue
              ) {
                let e = (e) => !e.touched && e.index === t.index;
                if (
                  (l && l.matchByName
                    ? (e = (e) => !e.touched && e.name === t.name)
                    : this.options.relativeXValue &&
                      (e = (e) => !e.touched && e.options.x === t.x),
                  !(i = A(h, e)))
                )
                  return;
              }
              return (
                i && void 0 !== (r = i && i.index) && (s = !0),
                void 0 === r && I(n) && (r = this.xData.indexOf(n, e)),
                r !== -1 &&
                  void 0 !== r &&
                  this.cropped &&
                  (r = r >= this.cropStart ? r - this.cropStart : r),
                !s && I(r) && h[r] && h[r].touched && (r = void 0),
                r
              );
            }

            updateData(t, e) {
              const i = this.options;
              const s = i.dataSorting;
              const r = this.points;
              const o = [];
              const a = this.requireSorting;
              const n = t.length === r.length;
              let h;
              let l;
              let d;
              let c;
              let p = !0;
              if (
                ((this.xIncrement = null),
                t.forEach(function (t, e) {
                  let l;
                  const d =
                    (S(t) &&
                      this.pointClass.prototype.optionsToObject.call(
                        { series: this },
                        t
                      )) ||
                    {};
                  const p = d.x;
                  d.id || I(p)
                    ? ((l = this.findPointIndex(d, c)) === -1 || void 0 === l
                        ? o.push(t)
                        : r[l] && t !== i.data[l]
                          ? (r[l].update(t, !1, null, !1),
                            (r[l].touched = !0),
                            a && (c = l + 1))
                          : r[l] && (r[l].touched = !0),
                      (!n ||
                        e !== l ||
                        (s && s.enabled) ||
                        this.hasDerivedData) &&
                        (h = !0))
                    : o.push(t);
                }, this),
                h)
              )
                for (l = r.length; l--; )
                  (d = r[l]) && !d.touched && d.remove && d.remove(!1, e);
              else
                !n || (s && s.enabled)
                  ? (p = !1)
                  : (t.forEach(function (t, e) {
                      t === r[e].y ||
                        r[e].destroyed ||
                        r[e].update(t, !1, null, !1);
                    }),
                    (o.length = 0));
              return (
                r.forEach(function (t) {
                  t && (t.touched = !1);
                }),
                !!p &&
                  (o.forEach(function (t) {
                    this.addPoint(t, !1, null, null, !1);
                  }, this),
                  this.xIncrement === null &&
                    this.xData &&
                    this.xData.length &&
                    ((this.xIncrement = x(this.xData)), this.autoIncrement()),
                  !0)
              );
            }

            setData(t, e = !0, i, s) {
              const r = this;
              const o = r.points;
              const a = (o && o.length) || 0;
              const n = r.options;
              const h = r.chart;
              const l = n.dataSorting;
              const d = r.xAxis;
              const c = n.turboThreshold;
              const p = this.xData;
              const u = this.yData;
              const g = r.pointArrayMap;
              const f = g && g.length;
              const m = n.keys;
              let x;
              let y;
              let b;
              let v = 0;
              let S = 1;
              let k = null;
              let C;
              h.options.chart.allowMutatingData ||
                (n.data && delete r.options.data,
                r.userOptions.data && delete r.userOptions.data,
                (C = B(!0, t)));
              const M = (t = C || t || []).length;
              if (
                (l && l.enabled && (t = this.sortData(t)),
                h.options.chart.allowMutatingData &&
                  !1 !== s &&
                  M &&
                  a &&
                  !r.cropped &&
                  !r.hasGroupedData &&
                  r.visible &&
                  !r.boosted &&
                  (b = this.updateData(t, i)),
                !b)
              ) {
                if (
                  ((r.xIncrement = null),
                  (r.colorCounter = 0),
                  this.parallelArrays.forEach(function (t) {
                    r[`${t}Data`].length = 0;
                  }),
                  c && M > c)
                ) {
                  if (I((k = r.getFirstValidPoint(t))))
                    for (x = 0; x < M; x++)
                      (p[x] = this.autoIncrement()), (u[x] = t[x]);
                  else if (E(k)) {
                    if (f) {
                      if (k.length === f)
                        for (x = 0; x < M; x++)
                          (p[x] = this.autoIncrement()), (u[x] = t[x]);
                      else
                        for (x = 0; x < M; x++)
                          (y = t[x]), (p[x] = y[0]), (u[x] = y.slice(1, f + 1));
                    } else if (
                      (m &&
                        ((v = m.indexOf('x')),
                        (S = m.indexOf('y')),
                        (v = v >= 0 ? v : 0),
                        (S = S >= 0 ? S : 1)),
                      k.length === 1 && (S = 0),
                      v === S)
                    )
                      for (x = 0; x < M; x++)
                        (p[x] = this.autoIncrement()), (u[x] = t[x][S]);
                    else
                      for (x = 0; x < M; x++)
                        (y = t[x]), (p[x] = y[v]), (u[x] = y[S]);
                  } else w(12, !1, h);
                } else
                  for (x = 0; x < M; x++)
                    (y = { series: r }),
                      r.pointClass.prototype.applyOptions.apply(y, [t[x]]),
                      r.updateParallelArrays(y, x);
                for (
                  u && j(u[0]) && w(14, !0, h),
                    r.data = [],
                    r.options.data = r.userOptions.data = t,
                    x = a;
                  x--;

                )
                  o[x]?.destroy();
                d && (d.minRange = d.userMinRange),
                  (r.isDirty = h.isDirtyBox = !0),
                  (r.isDirtyData = !!o),
                  (i = !1);
              }
              n.legendType === 'point' &&
                (this.processData(), this.generatePoints()),
                e && h.redraw(i);
            }

            sortData(t) {
              const e = this;
              const i = e.options.dataSorting.sortKey || 'y';
              const s = function (t, e) {
                return (
                  (S(e) &&
                    t.pointClass.prototype.optionsToObject.call(
                      { series: t },
                      e
                    )) ||
                  {}
                );
              };
              return (
                t.forEach(function (i, r) {
                  (t[r] = s(e, i)), (t[r].index = r);
                }, this),
                t
                  .concat()
                  .sort((t, e) => {
                    const s = O(i, t);
                    const r = O(i, e);
                    return r < s ? -1 : r > s ? 1 : 0;
                  })
                  .forEach(function (t, e) {
                    t.x = e;
                  }, this),
                e.linkedSeries &&
                  e.linkedSeries.forEach(function (e) {
                    const i = e.options;
                    const r = i.data;
                    (i.dataSorting && i.dataSorting.enabled) ||
                      !r ||
                      (r.forEach(function (i, o) {
                        (r[o] = s(e, i)),
                          t[o] && ((r[o].x = t[o].x), (r[o].index = o));
                      }),
                      e.setData(r, !1));
                  }),
                t
              );
            }

            getProcessedData(t) {
              const e = this;
              const i = e.xAxis;
              const s = e.options;
              const r = s.cropThreshold;
              const o = t || e.getExtremesFromAll || s.getExtremesFromAll;
              const a = i?.logarithmic;
              const n = e.isCartesian;
              let h;
              let l;
              let d = 0;
              let c;
              let p;
              let u;
              let g = e.xData;
              let f = e.yData;
              let m = !1;
              const x = g.length;
              i &&
                ((p = (c = i.getExtremes()).min),
                (u = c.max),
                (m = !!(i.categories && !i.names.length))),
                n &&
                  e.sorted &&
                  !o &&
                  (!r || x > r || e.forceCrop) &&
                  (g[x - 1] < p || g[0] > u
                    ? ((g = []), (f = []))
                    : e.yData &&
                      (g[0] < p || g[x - 1] > u) &&
                      ((g = (h = this.cropData(e.xData, e.yData, p, u)).xData),
                      (f = h.yData),
                      (d = h.start),
                      (l = !0)));
              const y = L(
                [a ? g.map(a.log2lin) : g],
                () => e.requireSorting && !m && w(15, !1, e.chart)
              );
              return {
                xData: g,
                yData: f,
                cropped: l,
                cropStart: d,
                closestPointRange: y,
              };
            }

            processData(t) {
              const e = this.xAxis;
              if (
                this.isCartesian &&
                !this.isDirty &&
                !e.isDirty &&
                !this.yAxis.isDirty &&
                !t
              )
                return !1;
              const i = this.getProcessedData();
              (this.cropped = i.cropped),
                (this.cropStart = i.cropStart),
                (this.processedXData = i.xData),
                (this.processedYData = i.yData),
                (this.closestPointRange = this.basePointRange =
                  i.closestPointRange),
                P(this, 'afterProcessData');
            }

            cropData(t, e, i, s) {
              const r = t.length;
              let o;
              let a;
              let n = 0;
              let h = r;
              for (o = 0; o < r; o++)
                if (t[o] >= i) {
                  n = Math.max(0, o - 1);
                  break;
                }
              for (a = o; a < r; a++)
                if (t[a] > s) {
                  h = a + 1;
                  break;
                }
              return {
                xData: t.slice(n, h),
                yData: e.slice(n, h),
                start: n,
                end: h,
              };
            }

            generatePoints() {
              const t = this.options;
              const e = this.processedData || t.data;
              const i = this.processedXData;
              const s = this.processedYData;
              const r = this.pointClass;
              const o = i.length;
              const a = this.cropStart || 0;
              const n = this.hasGroupedData;
              const h = t.keys;
              const l = [];
              const d = t.dataGrouping && t.dataGrouping.groupAll ? a : 0;
              let c;
              let p;
              let u;
              let g;
              let f = this.data;
              if (!f && !n) {
                const t = [];
                (t.length = e.length), (f = this.data = t);
              }
              for (h && n && (this.options.keys = !1), g = 0; g < o; g++)
                (p = a + g),
                  n
                    ? (((u = new r(this, [i[g]].concat(W(s[g])))).dataGroup =
                        this.groupMap[d + g]),
                      u.dataGroup.options &&
                        ((u.options = u.dataGroup.options),
                        T(u, u.dataGroup.options),
                        delete u.dataLabels))
                    : (u = f[p]) ||
                      void 0 === e[p] ||
                      (f[p] = u = new r(this, e[p], i[g])),
                  u && ((u.index = n ? d + g : p), (l[g] = u));
              if (((this.options.keys = h), f && (o !== (c = f.length) || n)))
                for (g = 0; g < c; g++)
                  g !== a || n || (g += o),
                    f[g] && (f[g].destroyElements(), (f[g].plotX = void 0));
              (this.data = f),
                (this.points = l),
                P(this, 'afterGeneratePoints');
            }

            getXExtremes(t) {
              return { min: y(t), max: x(t) };
            }

            getExtremes(t, e) {
              const i = this.xAxis;
              const s = this.yAxis;
              const r = this.processedXData || this.xData;
              const o = [];
              const a = this.requireSorting && !this.is('column') ? 1 : 0;
              const n = !!s && s.positiveValuesOnly;
              let h;
              let l;
              let d;
              let c;
              let p;
              let u;
              let g;
              let f = 0;
              let m = 0;
              let b = 0;
              const v = (t =
                t || this.stackedYData || this.processedYData || []).length;
              for (
                i && ((f = (h = i.getExtremes()).min), (m = h.max)), u = 0;
                u < v;
                u++
              )
                if (
                  ((c = r[u]),
                  (l =
                    (I((p = t[u])) || E(p)) &&
                    ((I(p) ? p > 0 : p.length) || !n)),
                  (d =
                    e ||
                    this.getExtremesFromAll ||
                    this.options.getExtremesFromAll ||
                    this.cropped ||
                    !i ||
                    ((r[u + a] || c) >= f && (r[u - a] || c) <= m)),
                  l && d)
                ) {
                  if ((g = p.length)) for (; g--; ) I(p[g]) && (o[b++] = p[g]);
                  else o[b++] = p;
                }
              const S = { activeYData: o, dataMin: y(o), dataMax: x(o) };
              return P(this, 'afterGetExtremes', { dataExtremes: S }), S;
            }

            applyExtremes() {
              const t = this.getExtremes();
              return (this.dataMin = t.dataMin), (this.dataMax = t.dataMax), t;
            }

            getFirstValidPoint(t) {
              const e = t.length;
              let i = 0;
              let s = null;
              for (; s === null && i < e; ) (s = t[i]), i++;
              return s;
            }

            translate() {
              this.processedXData || this.processData(), this.generatePoints();
              const t = this.options;
              const e = t.stacking;
              const i = this.xAxis;
              const s = i.categories;
              const r = this.enabledDataSorting;
              const o = this.yAxis;
              const a = this.points;
              const n = a.length;
              const h = this.pointPlacementToXValue();
              const l = !!h;
              const d = t.threshold;
              const c = t.startFromThreshold ? d : 0;
              let p;
              let u;
              let g;
              let f;
              let m = Number.MAX_VALUE;
              function x(t) {
                return b(t, -1e5, 1e5);
              }
              for (p = 0; p < n; p++) {
                let t;
                const n = a[p];
                const y = n.x;
                let b;
                let k;
                let C = n.y;
                let M = n.low;
                const w =
                  e &&
                  o.stacking?.stacks[
                    (this.negStacks && C < (c ? 0 : d) ? '-' : '') +
                      this.stackKey
                  ];
                (u = i.translate(y, !1, !1, !1, !0, h)),
                  (n.plotX = I(u) ? v(x(u)) : void 0),
                  e &&
                    this.visible &&
                    w &&
                    w[y] &&
                    ((f = this.getStackIndicator(f, y, this.index)),
                    !n.isNull && f.key && (k = (b = w[y]).points[f.key]),
                    b &&
                      E(k) &&
                      ((M = k[0]),
                      (C = k[1]),
                      M === c &&
                        f.key === w[y].base &&
                        (M = z(I(d) ? d : o.min)),
                      o.positiveValuesOnly && S(M) && M <= 0 && (M = void 0),
                      (n.total = n.stackTotal = z(b.total)),
                      (n.percentage =
                        S(n.y) && b.total ? (n.y / b.total) * 100 : void 0),
                      (n.stackY = C),
                      this.irregularWidths ||
                        b.setOffset(
                          this.pointXOffset || 0,
                          this.barW || 0,
                          void 0,
                          void 0,
                          void 0,
                          this.xAxis
                        ))),
                  (n.yBottom = S(M)
                    ? x(o.translate(M, !1, !0, !1, !0))
                    : void 0),
                  this.dataModify && (C = this.dataModify.modifyValue(C, p)),
                  I(C) &&
                    void 0 !== n.plotX &&
                    (t = I((t = o.translate(C, !1, !0, !1, !0)))
                      ? x(t)
                      : void 0),
                  (n.plotY = t),
                  (n.isInside = this.isPointInside(n)),
                  (n.clientX = l ? v(i.translate(y, !1, !1, !1, !0, h)) : u),
                  (n.negative = (n.y || 0) < (d || 0)),
                  (n.category = z(s && s[n.x], n.x)),
                  n.isNull ||
                    !1 === n.visible ||
                    (void 0 !== g && (m = Math.min(m, Math.abs(u - g))),
                    (g = u)),
                  (n.zone = this.zones.length ? n.getZone() : void 0),
                  !n.graphic && this.group && r && (n.isNew = !0);
              }
              (this.closestPointRangePx = m), P(this, 'afterTranslate');
            }

            getValidPoints(t, e, i) {
              const s = this.chart;
              return (t || this.points || []).filter(function (t) {
                const { plotX: r, plotY: o } = t;
                return (
                  !!(
                    (i || (!t.isNull && I(o))) &&
                    (!e || s.isInsidePlot(r, o, { inverted: s.inverted }))
                  ) && !1 !== t.visible
                );
              });
            }

            getClipBox() {
              const { chart: t, xAxis: e, yAxis: i } = this;
              let { x: s, y: r, width: o, height: a } = B(t.clipBox);
              return (
                e && e.len !== t.plotSizeX && (o = e.len),
                i && i.len !== t.plotSizeY && (a = i.len),
                t.inverted && !this.invertible && ([o, a] = [a, o]),
                { x: s, y: r, width: o, height: a }
              );
            }

            getSharedClipKey() {
              return (
                (this.sharedClipKey = `${this.options.xAxis || 0},${this.options.yAxis || 0}`),
                this.sharedClipKey
              );
            }

            setClip() {
              const { chart: t, group: e, markerGroup: i } = this;
              const s = t.sharedClips;
              const r = t.renderer;
              const o = this.getClipBox();
              const a = this.getSharedClipKey();
              let n = s[a];
              n ? n.animate(o) : (s[a] = n = r.clipRect(o)),
                e && e.clip(!1 === this.options.clip ? void 0 : n),
                i && i.clip();
            }

            animate(t) {
              const { chart: e, group: i, markerGroup: s } = this;
              const r = e.inverted;
              const o = d(this.options.animation);
              const a = [
                this.getSharedClipKey(),
                o.duration,
                o.easing,
                o.defer,
              ].join(',');
              let n = e.sharedClips[a];
              let h = e.sharedClips[`${a}m`];
              if (t && i) {
                const t = this.getClipBox();
                if (n) n.attr('height', t.height);
                else {
                  (t.width = 0),
                    r && (t.x = e.plotHeight),
                    (n = e.renderer.clipRect(t)),
                    (e.sharedClips[a] = n);
                  const i = {
                    x: -99,
                    y: -99,
                    width: r ? e.plotWidth + 199 : 99,
                    height: r ? 99 : e.plotHeight + 199,
                  };
                  (h = e.renderer.clipRect(i)), (e.sharedClips[`${a}m`] = h);
                }
                i.clip(n), s?.clip(h);
              } else if (n && !n.hasClass('highcharts-animating')) {
                const t = this.getClipBox();
                const i = o.step;
                (s?.element.childNodes.length || e.series.length > 1) &&
                  (o.step = function (t, e) {
                    i && i.apply(e, arguments),
                      e.prop === 'width' &&
                        h?.element &&
                        h.attr(r ? 'height' : 'width', t + 99);
                  }),
                  n.addClass('highcharts-animating').animate(t, o);
              }
            }

            afterAnimate() {
              this.setClip(),
                R(this.chart.sharedClips, (t, e, i) => {
                  t &&
                    !this.chart.container.querySelector(
                      `[clip-path="url(#${t.id})"]`
                    ) &&
                    (t.destroy(), delete i[e]);
                }),
                (this.finishedAnimating = !0),
                P(this, 'afterAnimate');
            }

            drawPoints(t = this.points) {
              let e;
              let i;
              let s;
              let r;
              let o;
              let a;
              let n;
              const h = this.chart;
              const l = h.styledMode;
              const { colorAxis: d, options: c } = this;
              const p = c.marker;
              const u = this[this.specialGroup || 'markerGroup'];
              const g = this.xAxis;
              const f = z(
                p.enabled,
                !g || !!g.isRadial || null,
                this.closestPointRangePx >= p.enabledThreshold * p.radius
              );
              if (!1 !== p.enabled || this._hasPointMarkers)
                for (e = 0; e < t.length; e++)
                  if (
                    ((r = (s = (i = t[e]).graphic) ? 'animate' : 'attr'),
                    (o = i.marker || {}),
                    (a = !!i.marker),
                    ((f && void 0 === o.enabled) || o.enabled) &&
                      !i.isNull &&
                      !1 !== i.visible)
                  ) {
                    const t = z(o.symbol, this.symbol, 'rect');
                    (n = this.markerAttribs(i, i.selected && 'select')),
                      this.enabledDataSorting &&
                        (i.startXPos = g.reversed ? -(n.width || 0) : g.width);
                    const e = !1 !== i.isInside;
                    if (
                      (!s &&
                        e &&
                        ((n.width || 0) > 0 || i.hasImage) &&
                        ((i.graphic = s =
                          h.renderer
                            .symbol(t, n.x, n.y, n.width, n.height, a ? o : p)
                            .add(u)),
                        this.enabledDataSorting &&
                          h.hasRendered &&
                          (s.attr({ x: i.startXPos }), (r = 'animate'))),
                      s &&
                        r === 'animate' &&
                        s[e ? 'show' : 'hide'](e).animate(n),
                      s)
                    ) {
                      const t = this.pointAttribs(
                        i,
                        l || !i.selected ? void 0 : 'select'
                      );
                      l ? d && s.css({ fill: t.fill }) : s[r](t);
                    }
                    s && s.addClass(i.getClassName(), !0);
                  } else s && (i.graphic = s.destroy());
            }

            markerAttribs(t, e) {
              const i = this.options;
              const s = i.marker;
              const r = t.marker || {};
              const o = r.symbol || s.symbol;
              const a = {};
              let n;
              let h;
              let l = z(r.radius, s && s.radius);
              e &&
                ((n = s.states[e]),
                (l = z(
                  (h = r.states && r.states[e]) && h.radius,
                  n && n.radius,
                  l && l + ((n && n.radiusPlus) || 0)
                ))),
                (t.hasImage = o && o.indexOf('url') === 0),
                t.hasImage && (l = 0);
              const d = t.pos();
              return (
                I(l) &&
                  d &&
                  ((a.x = d[0] - l),
                  (a.y = d[1] - l),
                  i.crisp && (a.x = Math.floor(a.x))),
                l && (a.width = a.height = 2 * l),
                a
              );
            }

            pointAttribs(t, e) {
              const i = this.options.marker;
              const s = t && t.options;
              const r = (s && s.marker) || {};
              const o = s && s.color;
              const a = t && t.color;
              const n = t && t.zone && t.zone.color;
              let h;
              let l;
              let d = this.color;
              let c;
              let p;
              let u = z(r.lineWidth, i.lineWidth);
              let g = 1;
              return (
                (d = o || n || a || d),
                (c = r.fillColor || i.fillColor || d),
                (p = r.lineColor || i.lineColor || d),
                (e = e || 'normal'),
                (h = i.states[e] || {}),
                (u = z(
                  (l = (r.states && r.states[e]) || {}).lineWidth,
                  h.lineWidth,
                  u + z(l.lineWidthPlus, h.lineWidthPlus, 0)
                )),
                (c = l.fillColor || h.fillColor || c),
                {
                  stroke: (p = l.lineColor || h.lineColor || p),
                  'stroke-width': u,
                  fill: c,
                  opacity: (g = z(l.opacity, h.opacity, g)),
                }
              );
            }

            destroy(t) {
              let e;
              let i;
              let s;
              const r = this;
              const o = r.chart;
              const a = /AppleWebKit\/533/.test(f.navigator.userAgent);
              const n = r.data || [];
              for (
                P(r, 'destroy', { keepEventsForUpdate: t }),
                  this.removeEvents(t),
                  (r.axisTypes || []).forEach(function (t) {
                    (s = r[t]) &&
                      s.series &&
                      (M(s.series, r), (s.isDirty = s.forceRedraw = !0));
                  }),
                  r.legendItem && r.chart.legend.destroyItem(r),
                  e = n.length;
                e--;

              )
                (i = n[e]) && i.destroy && i.destroy();
              for (const t of r.zones) k(t, void 0, !0);
              l.clearTimeout(r.animationTimeout),
                R(r, function (t, e) {
                  t instanceof h &&
                    !t.survive &&
                    t[a && e === 'group' ? 'hide' : 'destroy']();
                }),
                o.hoverSeries === r && (o.hoverSeries = void 0),
                M(o.series, r),
                o.orderItems('series'),
                R(r, function (e, i) {
                  (t && i === 'hcEvents') || delete r[i];
                });
            }

            applyZones() {
              const {
                area: t,
                chart: e,
                graph: i,
                zones: s,
                points: r,
                xAxis: o,
                yAxis: a,
                zoneAxis: n,
              } = this;
              const { inverted: h, renderer: l } = e;
              const d = this[`${n}Axis`];
              const { isXAxis: c, len: p = 0 } = d || {};
              const u = (i?.strokeWidth() || 0) / 2 + 1;
              const g = (t, e = 0, i = 0) => {
                h && (i = p - i);
                const { translated: s = 0, lineClip: r } = t;
                const o = i - s;
                r?.push([
                  'L',
                  e,
                  Math.abs(o) < u ? i - u * (o <= 0 ? -1 : 1) : s,
                ]);
              };
              if (s.length && (i || t) && d && I(d.min)) {
                const e = d.getExtremes().max;
                const u = (t) => {
                  t.forEach((e, i) => {
                    (e[0] === 'M' || e[0] === 'L') &&
                      (t[i] = [e[0], c ? p - e[1] : e[1], c ? e[2] : p - e[2]]);
                  });
                };
                if (
                  (s.forEach((t) => {
                    (t.lineClip = []),
                      (t.translated = b(
                        d.toPixels(z(t.value, e), !0) || 0,
                        0,
                        p
                      ));
                  }),
                  i && !this.showLine && i.hide(),
                  t && t.hide(),
                  n === 'y' && r.length < o.len)
                )
                  for (const t of r) {
                    const { plotX: e, plotY: i, zone: r } = t;
                    const o = r && s[s.indexOf(r) - 1];
                    r && g(r, e, i), o && g(o, e, i);
                  }
                let f = [];
                let m = d.toPixels(d.getExtremes().min, !0);
                s.forEach((e) => {
                  const s = e.lineClip || [];
                  const r = Math.round(e.translated || 0);
                  o.reversed && s.reverse();
                  let { clip: n, simpleClip: d } = e;
                  let p = 0;
                  let g = 0;
                  let x = o.len;
                  let y = a.len;
                  c ? ((p = r), (x = m)) : ((g = r), (y = m));
                  const b = [
                    ['M', p, g],
                    ['L', x, g],
                    ['L', x, y],
                    ['L', p, y],
                    ['Z'],
                  ];
                  const v = [b[0], ...s, b[1], b[2], ...f, b[3], b[4]];
                  (f = s.reverse()),
                    (m = r),
                    h && (u(v), t && u(b)),
                    n
                      ? (n.animate({ d: v }), d?.animate({ d: b }))
                      : ((n = e.clip = l.path(v)),
                        t && (d = e.simpleClip = l.path(b))),
                    i && e.graph?.clip(n),
                    t && e.area?.clip(d);
                });
              } else this.visible && (i && i.show(), t && t.show());
            }

            plotGroup(t, e, i, s, r) {
              let o = this[t];
              const a = !o;
              const n = { visibility: i, zIndex: s || 0.1 };
              return (
                S(this.opacity) &&
                  !this.chart.styledMode &&
                  this.state !== 'inactive' &&
                  (n.opacity = this.opacity),
                o || (this[t] = o = this.chart.renderer.g().add(r)),
                o.addClass(
                  `highcharts-${e} highcharts-series-${this.index} highcharts-${
                    this.type
                  }-series ${
                    S(this.colorIndex)
                      ? `highcharts-color-${this.colorIndex} `
                      : ''
                  }${this.options.className || ''}${
                    o.hasClass('highcharts-tracker')
                      ? ' highcharts-tracker'
                      : ''
                  }`,
                  !0
                ),
                o.attr(n)[a ? 'attr' : 'animate'](this.getPlotBox(e)),
                o
              );
            }

            getPlotBox(t) {
              let e = this.xAxis;
              let i = this.yAxis;
              const s = this.chart;
              const r =
                s.inverted &&
                !s.polar &&
                e &&
                this.invertible &&
                t === 'series';
              return (
                s.inverted && ((e = i), (i = this.xAxis)),
                {
                  translateX: e ? e.left : s.plotLeft,
                  translateY: i ? i.top : s.plotTop,
                  rotation: r ? 90 : 0,
                  rotationOriginX: r ? (e.len - i.len) / 2 : 0,
                  rotationOriginY: r ? (e.len + i.len) / 2 : 0,
                  scaleX: r ? -1 : 1,
                  scaleY: 1,
                }
              );
            }

            removeEvents(t) {
              const { eventsToUnbind: e } = this;
              t || N(this),
                e.length &&
                  (e.forEach((t) => {
                    t();
                  }),
                  (e.length = 0));
            }

            render() {
              const t = this;
              const { chart: e, options: i, hasRendered: s } = t;
              const r = d(i.animation);
              const o = t.visible ? 'inherit' : 'hidden';
              const a = i.zIndex;
              const n = e.seriesGroup;
              let h = t.finishedAnimating ? 0 : r.duration;
              P(this, 'render'),
                t.plotGroup('group', 'series', o, a, n),
                (t.markerGroup = t.plotGroup(
                  'markerGroup',
                  'markers',
                  o,
                  a,
                  n
                )),
                !1 !== i.clip && t.setClip(),
                h && t.animate?.(!0),
                t.drawGraph && (t.drawGraph(), t.applyZones()),
                t.visible && t.drawPoints(),
                t.drawDataLabels?.(),
                t.redrawPoints?.(),
                i.enableMouseTracking && t.drawTracker?.(),
                h && t.animate?.(),
                s ||
                  (h && r.defer && (h += r.defer),
                  (t.animationTimeout = G(() => {
                    t.afterAnimate();
                  }, h || 0))),
                (t.isDirty = !1),
                (t.hasRendered = !0),
                P(t, 'afterRender');
            }

            redraw() {
              const t = this.isDirty || this.isDirtyData;
              this.translate(), this.render(), t && delete this.kdTree;
            }

            reserveSpace() {
              return (
                this.visible || !this.chart.options.chart.ignoreHiddenSeries
              );
            }

            searchPoint(t, e) {
              const { xAxis: i, yAxis: s } = this;
              const r = this.chart.inverted;
              return this.searchKDTree(
                {
                  clientX: r ? i.len - t.chartY + i.pos : t.chartX - i.pos,
                  plotY: r ? s.len - t.chartX + s.pos : t.chartY - s.pos,
                },
                e,
                t
              );
            }

            buildKDTree(t) {
              this.buildingKdTree = !0;
              const e = this;
              const i = e.options.findNearestPointBy.indexOf('y') > -1 ? 2 : 1;
              delete e.kdTree,
                G(
                  function () {
                    (e.kdTree = (function t(i, s, r) {
                      let o;
                      let a;
                      const n = i?.length;
                      if (n)
                        return (
                          (o = e.kdAxisArray[s % r]),
                          i.sort((t, e) => (t[o] || 0) - (e[o] || 0)),
                          {
                            point: i[(a = Math.floor(n / 2))],
                            left: t(i.slice(0, a), s + 1, r),
                            right: t(i.slice(a + 1), s + 1, r),
                          }
                        );
                    })(e.getValidPoints(void 0, !e.directTouch), i, i)),
                      (e.buildingKdTree = !1);
                  },
                  e.options.kdNow || t?.type === 'touchstart' ? 0 : 1
                );
            }

            searchKDTree(t, e, i) {
              const s = this;
              const [r, o] = this.kdAxisArray;
              const a = e ? 'distX' : 'dist';
              const n =
                (s.options.findNearestPointBy || '').indexOf('y') > -1 ? 2 : 1;
              const h = !!s.isBubble;
              if (
                (this.kdTree || this.buildingKdTree || this.buildKDTree(i),
                this.kdTree)
              )
                return (function t(e, i, n, l) {
                  const d = i.point;
                  const c = s.kdAxisArray[n % l];
                  let p;
                  let u;
                  let g = d;
                  !(function (t, e) {
                    const i = t[r];
                    const s = e[r];
                    const a = S(i) && S(s) ? i - s : null;
                    const n = t[o];
                    const l = e[o];
                    const d = S(n) && S(l) ? n - l : 0;
                    const c = (h && e.marker?.radius) || 0;
                    (e.dist = Math.sqrt(((a && a * a) || 0) + d * d) - c),
                      (e.distX = S(a) ? Math.abs(a) - c : Number.MAX_VALUE);
                  })(e, d);
                  const f =
                    (e[c] || 0) - (d[c] || 0) + ((h && d.marker?.radius) || 0);
                  const m = f < 0 ? 'left' : 'right';
                  const x = f < 0 ? 'right' : 'left';
                  return (
                    i[m] && (g = (p = t(e, i[m], n + 1, l))[a] < g[a] ? p : d),
                    i[x] &&
                      Math.sqrt(f * f) < g[a] &&
                      (g = (u = t(e, i[x], n + 1, l))[a] < g[a] ? u : g),
                    g
                  );
                })(t, this.kdTree, n, n);
            }

            pointPlacementToXValue() {
              const { options: t, xAxis: e } = this;
              let i = t.pointPlacement;
              return (
                i === 'between' && (i = e.reversed ? -0.5 : 0.5),
                I(i) ? i * (t.pointRange || e.pointRange) : 0
              );
            }

            isPointInside(t) {
              const { chart: e, xAxis: i, yAxis: s } = this;
              const { plotX: r = -1, plotY: o = -1 } = t;
              return (
                o >= 0 &&
                o <= (s ? s.len : e.plotHeight) &&
                r >= 0 &&
                r <= (i ? i.len : e.plotWidth)
              );
            }

            drawTracker() {
              const t = this;
              const e = t.options;
              const i = e.trackByArea;
              const s = [].concat((i ? t.areaPath : t.graphPath) || []);
              const r = t.chart;
              const o = r.pointer;
              const a = r.renderer;
              const n = r.options.tooltip?.snap || 0;
              const h = () => {
                e.enableMouseTracking && r.hoverSeries !== t && t.onMouseOver();
              };
              const l = `rgba(192,192,192,${g ? 1e-4 : 0.002})`;
              let d = t.tracker;
              d
                ? d.attr({ d: s })
                : t.graph &&
                  ((t.tracker = d =
                    a
                      .path(s)
                      .attr({
                        visibility: t.visible ? 'inherit' : 'hidden',
                        zIndex: 2,
                      })
                      .addClass(
                        i
                          ? 'highcharts-tracker-area'
                          : 'highcharts-tracker-line'
                      )
                      .add(t.group)),
                  r.styledMode ||
                    d.attr({
                      'stroke-linecap': 'round',
                      'stroke-linejoin': 'round',
                      stroke: l,
                      fill: i ? l : 'none',
                      'stroke-width': t.graph.strokeWidth() + (i ? 0 : 2 * n),
                    }),
                  [t.tracker, t.markerGroup, t.dataLabelsGroup].forEach((t) => {
                    t &&
                      (t
                        .addClass('highcharts-tracker')
                        .on('mouseover', h)
                        .on('mouseout', (t) => {
                          o?.onTrackerMouseOut(t);
                        }),
                      e.cursor && !r.styledMode && t.css({ cursor: e.cursor }),
                      t.on('touchstart', h));
                  })),
                P(this, 'afterDrawTracker');
            }

            addPoint(t, e, i, s, r) {
              let o;
              let a;
              const n = this.options;
              const h = this.data;
              const l = this.chart;
              const d = this.xAxis;
              const c = d && d.hasNames && d.names;
              const p = n.data;
              const u = this.xData;
              e = z(e, !0);
              const g = { series: this };
              this.pointClass.prototype.applyOptions.apply(g, [t]);
              const f = g.x;
              if (((a = u.length), this.requireSorting && f < u[a - 1]))
                for (o = !0; a && u[a - 1] > f; ) a--;
              this.updateParallelArrays(g, 'splice', [a, 0, 0]),
                this.updateParallelArrays(g, a),
                c && g.name && (c[f] = g.name),
                p.splice(a, 0, t),
                (o || this.processedData) &&
                  (this.data.splice(a, 0, null), this.processData()),
                n.legendType === 'point' && this.generatePoints(),
                i &&
                  (h[0] && h[0].remove
                    ? h[0].remove(!1)
                    : (h.shift(),
                      this.updateParallelArrays(g, 'shift'),
                      p.shift())),
                !1 !== r && P(this, 'addPoint', { point: g }),
                (this.isDirty = !0),
                (this.isDirtyData = !0),
                e && l.redraw(s);
            }

            removePoint(t, e, i) {
              const s = this;
              const r = s.data;
              const o = r[t];
              const a = s.points;
              const n = s.chart;
              const h = function () {
                a && a.length === r.length && a.splice(t, 1),
                  r.splice(t, 1),
                  s.options.data.splice(t, 1),
                  s.updateParallelArrays(o || { series: s }, 'splice', [t, 1]),
                  o && o.destroy(),
                  (s.isDirty = !0),
                  (s.isDirtyData = !0),
                  e && n.redraw();
              };
              c(i, n),
                (e = z(e, !0)),
                o ? o.firePointEvent('remove', null, h) : h();
            }

            remove(t, e, i, s) {
              const r = this;
              const o = r.chart;
              function a() {
                r.destroy(s),
                  (o.isDirtyLegend = o.isDirtyBox = !0),
                  o.linkSeries(s),
                  z(t, !0) && o.redraw(e);
              }
              !1 !== i ? P(r, 'remove', null, a) : a();
            }

            update(t, e) {
              P(this, 'update', { options: (t = C(t, this.userOptions)) });
              const i = this;
              const s = i.chart;
              const r = i.userOptions;
              const o = i.initialType || i.type;
              const a = s.options.plotOptions;
              const n = m[o].prototype;
              const h = i.finishedAnimating && { animation: !1 };
              const l = {};
              let d;
              let c;
              let p = [
                'colorIndex',
                'eventOptions',
                'navigatorSeries',
                'symbolIndex',
                'baseSeries',
              ];
              let u = t.type || r.type || s.options.chart.type;
              const g = !(
                this.hasDerivedData ||
                (u && u !== this.type) ||
                void 0 !== t.pointStart ||
                void 0 !== t.pointInterval ||
                void 0 !== t.relativeXValue ||
                t.joinBy ||
                t.mapData ||
                [
                  'dataGrouping',
                  'pointStart',
                  'pointInterval',
                  'pointIntervalUnit',
                  'keys',
                ].some((t) => i.hasOptionChanged(t))
              );
              (u = u || o),
                g &&
                  (p.push(
                    'data',
                    'isDirtyData',
                    'isDirtyCanvas',
                    'points',
                    'processedData',
                    'processedXData',
                    'processedYData',
                    'xIncrement',
                    'cropped',
                    '_hasPointMarkers',
                    'hasDataLabels',
                    'nodes',
                    'layout',
                    'level',
                    'mapMap',
                    'mapData',
                    'minY',
                    'maxY',
                    'minX',
                    'maxX',
                    'transformGroups'
                  ),
                  !1 !== t.visible && p.push('area', 'graph'),
                  i.parallelArrays.forEach(function (t) {
                    p.push(`${t}Data`);
                  }),
                  t.data &&
                    (t.dataSorting && T(i.options.dataSorting, t.dataSorting),
                    this.setData(t.data, !1))),
                (t = B(
                  r,
                  {
                    index: void 0 === r.index ? i.index : r.index,
                    pointStart:
                      a?.series?.pointStart ?? r.pointStart ?? i.xData?.[0],
                  },
                  !g && { data: i.options.data },
                  t,
                  h
                )),
                g && t.data && (t.data = i.options.data),
                (p = [
                  'group',
                  'markerGroup',
                  'dataLabelsGroup',
                  'transformGroup',
                ].concat(p)).forEach(function (t) {
                  (p[t] = i[t]), delete i[t];
                });
              let f = !1;
              if (m[u]) {
                if (((f = u !== i.type), i.remove(!1, !1, !1, !0), f)) {
                  if ((s.propFromSeries(), Object.setPrototypeOf))
                    Object.setPrototypeOf(i, m[u].prototype);
                  else {
                    const t =
                      Object.hasOwnProperty.call(i, 'hcEvents') && i.hcEvents;
                    for (c in n) i[c] = void 0;
                    T(i, m[u].prototype),
                      t ? (i.hcEvents = t) : delete i.hcEvents;
                  }
                }
              } else w(17, !0, s, { missingModuleFor: u });
              if (
                (p.forEach(function (t) {
                  i[t] = p[t];
                }),
                i.init(s, t),
                g && this.points)
              )
                for (const t of (!1 === (d = i.options).visible
                  ? ((l.graphic = 1), (l.dataLabel = 1))
                  : (this.hasMarkerChanged(d, r) && (l.graphic = 1),
                    i.hasDataLabels?.() || (l.dataLabel = 1)),
                this.points))
                  t &&
                    t.series &&
                    (t.resolveColor(),
                    Object.keys(l).length && t.destroyElements(l),
                    !1 === d.showInLegend &&
                      t.legendItem &&
                      s.legend.destroyItem(t));
              (i.initialType = o),
                s.linkSeries(),
                s.setSortedData(),
                f && i.linkedSeries.length && (i.isDirtyData = !0),
                P(this, 'afterUpdate'),
                z(e, !0) && s.redraw(!!g && void 0);
            }

            setName(t) {
              (this.name = this.options.name = this.userOptions.name = t),
                (this.chart.isDirtyLegend = !0);
            }

            hasOptionChanged(t) {
              const e = this.chart;
              const i = this.options[t];
              const s = e.options.plotOptions;
              const r = this.userOptions[t];
              const o = z(s?.[this.type]?.[t], s?.series?.[t]);
              return r && !S(o) ? i !== r : i !== z(o, i);
            }

            onMouseOver() {
              const t = this.chart;
              const e = t.hoverSeries;
              const i = t.pointer;
              i?.setHoverChartIndex(),
                e && e !== this && e.onMouseOut(),
                this.options.events.mouseOver && P(this, 'mouseOver'),
                this.setState('hover'),
                (t.hoverSeries = this);
            }

            onMouseOut() {
              const t = this.options;
              const e = this.chart;
              const i = e.tooltip;
              const s = e.hoverPoint;
              (e.hoverSeries = null),
                s && s.onMouseOut(),
                this && t.events.mouseOut && P(this, 'mouseOut'),
                i &&
                  !this.stickyTracking &&
                  (!i.shared || this.noSharedTooltip) &&
                  i.hide(),
                e.series.forEach(function (t) {
                  t.setState('', !0);
                });
            }

            setState(t, e) {
              const i = this;
              const s = i.options;
              const r = i.graph;
              const o = s.inactiveOtherPoints;
              const a = s.states;
              const n = z(
                a[t || 'normal'] && a[t || 'normal'].animation,
                i.chart.options.chart.animation
              );
              let h = s.lineWidth;
              let l = s.opacity;
              if (
                ((t = t || ''),
                i.state !== t &&
                  ([i.group, i.markerGroup, i.dataLabelsGroup].forEach(
                    function (e) {
                      e &&
                        (i.state &&
                          e.removeClass(`highcharts-series-${i.state}`),
                        t && e.addClass(`highcharts-series-${t}`));
                    }
                  ),
                  (i.state = t),
                  !i.chart.styledMode))
              ) {
                if (a[t] && !1 === a[t].enabled) return;
                if (
                  (t &&
                    ((h = a[t].lineWidth || h + (a[t].lineWidthPlus || 0)),
                    (l = z(a[t].opacity, l))),
                  r && !r.dashstyle && I(h))
                )
                  for (const t of [r, ...this.zones.map((t) => t.graph)])
                    t?.animate({ 'stroke-width': h }, n);
                o ||
                  [
                    i.group,
                    i.markerGroup,
                    i.dataLabelsGroup,
                    i.labelBySeries,
                  ].forEach(function (t) {
                    t && t.animate({ opacity: l }, n);
                  });
              }
              e && o && i.points && i.setAllPointsToState(t || void 0);
            }

            setAllPointsToState(t) {
              this.points.forEach(function (e) {
                e.setState && e.setState(t);
              });
            }

            setVisible(t, e) {
              const i = this;
              const s = i.chart;
              const r = s.options.chart.ignoreHiddenSeries;
              const o = i.visible;
              i.visible =
                t =
                i.options.visible =
                i.userOptions.visible =
                  void 0 === t ? !o : t;
              const a = t ? 'show' : 'hide';
              [
                'group',
                'dataLabelsGroup',
                'markerGroup',
                'tracker',
                'tt',
              ].forEach((t) => {
                i[t]?.[a]();
              }),
                (s.hoverSeries === i || s.hoverPoint?.series === i) &&
                  i.onMouseOut(),
                i.legendItem && s.legend.colorizeItem(i, t),
                (i.isDirty = !0),
                i.options.stacking &&
                  s.series.forEach((t) => {
                    t.options.stacking && t.visible && (t.isDirty = !0);
                  }),
                i.linkedSeries.forEach((e) => {
                  e.setVisible(t, !1);
                }),
                r && (s.isDirtyBox = !0),
                P(i, a),
                !1 !== e && s.redraw();
            }

            show() {
              this.setVisible(!0);
            }

            hide() {
              this.setVisible(!1);
            }

            select(t) {
              (this.selected =
                t =
                this.options.selected =
                  void 0 === t ? !this.selected : t),
                this.checkbox && (this.checkbox.checked = t),
                P(this, t ? 'select' : 'unselect');
            }

            shouldShowTooltip(t, e, i = {}) {
              return (
                (i.series = this),
                (i.visiblePlotOnly = !0),
                this.chart.isInsidePlot(t, e, i)
              );
            }

            drawLegendSymbol(t, e) {
              r[this.options.legendSymbol || 'rectangle']?.call(this, t, e);
            }
          }
          return (
            (H.defaultOptions = a),
            (H.types = n.seriesTypes),
            (H.registerType = n.registerSeriesType),
            T(H.prototype, {
              axisTypes: ['xAxis', 'yAxis'],
              coll: 'series',
              colorCounter: 0,
              directTouch: !1,
              invertible: !0,
              isCartesian: !0,
              kdAxisArray: ['clientX', 'plotY'],
              parallelArrays: ['x', 'y'],
              pointClass: o,
              requireSorting: !0,
              sorted: !0,
            }),
            (n.series = H),
            H
          );
        }
      ),
      i(
        e,
        'Core/Chart/Chart.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Axis/Axis.js'],
          e['Core/Defaults.js'],
          e['Core/Templating.js'],
          e['Core/Foundation.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/RendererRegistry.js'],
          e['Core/Series/Series.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Renderer/SVG/SVGRenderer.js'],
          e['Core/Time.js'],
          e['Core/Utilities.js'],
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Axis/Tick.js'],
        ],
        function (t, e, i, s, r, o, a, n, h, l, d, c, p, u) {
          const { animate: g, animObject: f, setAnimation: m } = t;
          const { defaultOptions: x, defaultTime: y } = i;
          const { numberFormat: b } = s;
          const { registerEventOptions: v } = r;
          const { charts: S, doc: k, marginNames: C, svg: M, win: w } = o;
          const { seriesTypes: T } = h;
          const {
            addEvent: A,
            attr: P,
            createElement: L,
            css: O,
            defined: D,
            diffObjects: E,
            discardElement: I,
            erase: j,
            error: B,
            extend: R,
            find: z,
            fireEvent: N,
            getStyle: W,
            isArray: G,
            isNumber: H,
            isObject: X,
            isString: F,
            merge: Y,
            objectEach: U,
            pick: V,
            pInt: $,
            relativeLength: Z,
            removeEvent: _,
            splat: q,
            syncTimeout: K,
            uniqueKey: J,
          } = c;
          class Q {
            static chart(t, e, i) {
              return new Q(t, e, i);
            }

            constructor(t, e, i) {
              this.sharedClips = {};
              const s = [...arguments];
              (F(t) || t.nodeName) && (this.renderTo = s.shift()),
                this.init(s[0], s[1]);
            }

            setZoomOptions() {
              const t = this.options.chart;
              const e = t.zooming;
              this.zooming = {
                ...e,
                type: V(t.zoomType, e.type),
                key: V(t.zoomKey, e.key),
                pinchType: V(t.pinchType, e.pinchType),
                singleTouch: V(t.zoomBySingleTouch, e.singleTouch, !1),
                resetButton: Y(e.resetButton, t.resetZoomButton),
              };
            }

            init(t, e) {
              N(this, 'init', { args: arguments }, function () {
                const i = Y(x, t);
                const s = i.chart;
                (this.userOptions = R({}, t)),
                  (this.margin = []),
                  (this.spacing = []),
                  (this.labelCollectors = []),
                  (this.callback = e),
                  (this.isResizing = 0),
                  (this.options = i),
                  (this.axes = []),
                  (this.series = []),
                  (this.time =
                    t.time && Object.keys(t.time).length
                      ? new d(t.time)
                      : o.time),
                  (this.numberFormatter = s.numberFormatter || b),
                  (this.styledMode = s.styledMode),
                  (this.hasCartesianSeries = s.showAxes),
                  (this.index = S.length),
                  S.push(this),
                  o.chartCount++,
                  v(this, s),
                  (this.xAxis = []),
                  (this.yAxis = []),
                  (this.pointCount =
                    this.colorCounter =
                    this.symbolCounter =
                      0),
                  this.setZoomOptions(),
                  N(this, 'afterInit'),
                  this.firstRender();
              });
            }

            initSeries(t) {
              const e = this.options.chart;
              const i = t.type || e.type;
              const s = T[i];
              s || B(17, !0, this, { missingModuleFor: i });
              const r = new s();
              return typeof r.init === 'function' && r.init(this, t), r;
            }

            setSortedData() {
              this.getSeriesOrderByLinks().forEach(function (t) {
                t.points ||
                  t.data ||
                  !t.enabledDataSorting ||
                  t.setData(t.options.data, !1);
              });
            }

            getSeriesOrderByLinks() {
              return this.series.concat().sort(function (t, e) {
                return t.linkedSeries.length || e.linkedSeries.length
                  ? e.linkedSeries.length - t.linkedSeries.length
                  : 0;
              });
            }

            orderItems(t, e = 0) {
              const i = this[t];
              const s = (this.options[t] = q(this.options[t]).slice());
              const r = (this.userOptions[t] = this.userOptions[t]
                ? q(this.userOptions[t]).slice()
                : []);
              if ((this.hasRendered && (s.splice(e), r.splice(e)), i))
                for (let t = e, o = i.length; t < o; ++t) {
                  const e = i[t];
                  e &&
                    ((e.index = t),
                    e instanceof n && (e.name = e.getName()),
                    e.options.isInternal ||
                      ((s[t] = e.options), (r[t] = e.userOptions)));
                }
            }

            isInsidePlot(t, e, i = {}) {
              const {
                inverted: s,
                plotBox: r,
                plotLeft: o,
                plotTop: a,
                scrollablePlotBox: n,
              } = this;
              const { scrollLeft: h = 0, scrollTop: l = 0 } =
                (i.visiblePlotOnly &&
                  this.scrollablePlotArea?.scrollingContainer) ||
                {};
              const d = i.series;
              const c = (i.visiblePlotOnly && n) || r;
              const p = i.inverted ? e : t;
              const u = i.inverted ? t : e;
              const g = { x: p, y: u, isInsidePlot: !0, options: i };
              if (!i.ignoreX) {
                const t = (d && (s && !this.polar ? d.yAxis : d.xAxis)) || {
                  pos: o,
                  len: 1 / 0,
                };
                const e = i.paneCoordinates ? t.pos + p : o + p;
                (e >= Math.max(h + o, t.pos) &&
                  e <= Math.min(h + o + c.width, t.pos + t.len)) ||
                  (g.isInsidePlot = !1);
              }
              if (!i.ignoreY && g.isInsidePlot) {
                const t = (!s && i.axis && !i.axis.isXAxis && i.axis) ||
                  (d && (s ? d.xAxis : d.yAxis)) || { pos: a, len: 1 / 0 };
                const e = i.paneCoordinates ? t.pos + u : a + u;
                (e >= Math.max(l + a, t.pos) &&
                  e <= Math.min(l + a + c.height, t.pos + t.len)) ||
                  (g.isInsidePlot = !1);
              }
              return N(this, 'afterIsInsidePlot', g), g.isInsidePlot;
            }

            redraw(t) {
              N(this, 'beforeRedraw');
              const e = this.hasCartesianSeries
                ? this.axes
                : this.colorAxis || [];
              const i = this.series;
              const s = this.pointer;
              const r = this.legend;
              const o = this.userOptions.legend;
              const a = this.renderer;
              const n = a.isHidden();
              const h = [];
              let l;
              let d;
              let c;
              let p = this.isDirtyBox;
              let u = this.isDirtyLegend;
              let g;
              for (
                a.rootFontSize = a.boxWrapper.getStyle('font-size'),
                  this.setResponsive && this.setResponsive(!1),
                  m(!!this.hasRendered && t, this),
                  n && this.temporaryDisplay(),
                  this.layOutTitles(!1),
                  c = i.length;
                c--;

              )
                if (
                  ((g = i[c]).options.stacking || g.options.centerInCategory) &&
                  ((d = !0), g.isDirty)
                ) {
                  l = !0;
                  break;
                }
              if (l)
                for (c = i.length; c--; )
                  (g = i[c]).options.stacking && (g.isDirty = !0);
              i.forEach(function (t) {
                t.isDirty &&
                  (t.options.legendType === 'point'
                    ? (typeof t.updateTotals === 'function' && t.updateTotals(),
                      (u = !0))
                    : o && (o.labelFormatter || o.labelFormat) && (u = !0)),
                  t.isDirtyData && N(t, 'updatedData');
              }),
                u &&
                  r &&
                  r.options.enabled &&
                  (r.render(), (this.isDirtyLegend = !1)),
                d && this.getStacks(),
                e.forEach(function (t) {
                  t.updateNames(), t.setScale();
                }),
                this.getMargins(),
                e.forEach(function (t) {
                  t.isDirty && (p = !0);
                }),
                e.forEach(function (t) {
                  const e = `${t.min},${t.max}`;
                  t.extKey !== e &&
                    ((t.extKey = e),
                    h.push(function () {
                      N(t, 'afterSetExtremes', R(t.eventArgs, t.getExtremes())),
                        delete t.eventArgs;
                    })),
                    (p || d) && t.redraw();
                }),
                p && this.drawChartBox(),
                N(this, 'predraw'),
                i.forEach(function (t) {
                  (p || t.isDirty) && t.visible && t.redraw(),
                    (t.isDirtyData = !1);
                }),
                s && s.reset(!0),
                a.draw(),
                N(this, 'redraw'),
                N(this, 'render'),
                n && this.temporaryDisplay(!0),
                h.forEach(function (t) {
                  t.call();
                });
            }

            get(t) {
              const e = this.series;
              function i(e) {
                return e.id === t || (e.options && e.options.id === t);
              }
              let s = z(this.axes, i) || z(this.series, i);
              for (let t = 0; !s && t < e.length; t++)
                s = z(e[t].points || [], i);
              return s;
            }

            getAxes() {
              const t = this.userOptions;
              for (const i of (N(this, 'getAxes'), ['xAxis', 'yAxis']))
                for (const s of (t[i] = q(t[i] || {}))) new e(this, s, i);
              N(this, 'afterGetAxes');
            }

            getSelectedPoints() {
              return this.series.reduce(
                (t, e) => (
                  e.getPointsCollection().forEach((e) => {
                    V(e.selectedStaging, e.selected) && t.push(e);
                  }),
                  t
                ),
                []
              );
            }

            getSelectedSeries() {
              return this.series.filter(function (t) {
                return t.selected;
              });
            }

            setTitle(t, e, i) {
              this.applyDescription('title', t),
                this.applyDescription('subtitle', e),
                this.applyDescription('caption', void 0),
                this.layOutTitles(i);
            }

            applyDescription(t, e) {
              const i = this;
              const s = (this.options[t] = Y(this.options[t], e));
              let r = this[t];
              r && e && (this[t] = r = r.destroy()),
                s &&
                  !r &&
                  (((r = this.renderer
                    .text(s.text, 0, 0, s.useHTML)
                    .attr({
                      align: s.align,
                      class: `highcharts-${t}`,
                      zIndex: s.zIndex || 4,
                    })
                    .add()).update = function (e, s) {
                    i.applyDescription(t, e), i.layOutTitles(s);
                  }),
                  this.styledMode ||
                    r.css(
                      R(
                        t === 'title'
                          ? { fontSize: this.options.isStock ? '1em' : '1.2em' }
                          : {},
                        s.style
                      )
                    ),
                  (this[t] = r));
            }

            layOutTitles(t = !0) {
              const e = [0, 0, 0];
              const i = this.renderer;
              const s = this.spacingBox;
              ['title', 'subtitle', 'caption'].forEach(function (t) {
                const r = this[t];
                const o = this.options[t];
                const a = o.verticalAlign || 'top';
                const n =
                  t === 'title'
                    ? a === 'top'
                      ? -3
                      : 0
                    : a === 'top'
                      ? e[0] + 2
                      : 0;
                if (r) {
                  r.css({
                    width: `${o.width || s.width + (o.widthAdjust || 0)}px`,
                  });
                  const t = i.fontMetrics(r).b;
                  const h = Math.round(r.getBBox(o.useHTML).height);
                  r.align(
                    R({ y: a === 'bottom' ? t : n + t, height: h }, o),
                    !1,
                    'spacingBox'
                  ),
                    o.floating ||
                      (a === 'top'
                        ? (e[0] = Math.ceil(e[0] + h))
                        : a === 'bottom' && (e[2] = Math.ceil(e[2] + h)));
                }
              }, this),
                e[0] &&
                  (this.options.title.verticalAlign || 'top') === 'top' &&
                  (e[0] += this.options.title.margin),
                e[2] &&
                  this.options.caption.verticalAlign === 'bottom' &&
                  (e[2] += this.options.caption.margin);
              const r =
                !this.titleOffset || this.titleOffset.join(',') !== e.join(',');
              (this.titleOffset = e),
                N(this, 'afterLayOutTitles'),
                !this.isDirtyBox &&
                  r &&
                  ((this.isDirtyBox = this.isDirtyLegend = r),
                  this.hasRendered && t && this.isDirtyBox && this.redraw());
            }

            getContainerBox() {
              return {
                width: W(this.renderTo, 'width', !0) || 0,
                height: W(this.renderTo, 'height', !0) || 0,
              };
            }

            getChartSize() {
              const t = this.options.chart;
              const e = t.width;
              const i = t.height;
              const s = this.getContainerBox();
              (this.chartWidth = Math.max(0, e || s.width || 600)),
                (this.chartHeight = Math.max(
                  0,
                  Z(i, this.chartWidth) || (s.height > 1 ? s.height : 400)
                )),
                (this.containerBox = s);
            }

            temporaryDisplay(t) {
              let e = this.renderTo;
              let i;
              if (t)
                for (; e && e.style; )
                  e.hcOrigStyle && (O(e, e.hcOrigStyle), delete e.hcOrigStyle),
                    e.hcOrigDetached &&
                      (k.body.removeChild(e), (e.hcOrigDetached = !1)),
                    (e = e.parentNode);
              else
                for (
                  ;
                  e &&
                  e.style &&
                  (k.body.contains(e) ||
                    e.parentNode ||
                    ((e.hcOrigDetached = !0), k.body.appendChild(e)),
                  (W(e, 'display', !1) === 'none' || e.hcOricDetached) &&
                    ((e.hcOrigStyle = {
                      display: e.style.display,
                      height: e.style.height,
                      overflow: e.style.overflow,
                    }),
                    (i = { display: 'block', overflow: 'hidden' }),
                    e !== this.renderTo && (i.height = 0),
                    O(e, i),
                    e.offsetWidth ||
                      e.style.setProperty('display', 'block', 'important')),
                  (e = e.parentNode) !== k.body);

                );
            }

            setClassName(t) {
              this.container.className = `highcharts-container ${t || ''}`;
            }

            getContainer() {
              const t = this.options;
              const e = t.chart;
              const i = 'data-highcharts-chart';
              const s = J();
              let r;
              let o = this.renderTo;
              o || (this.renderTo = o = e.renderTo),
                F(o) && (this.renderTo = o = k.getElementById(o)),
                o || B(13, !0, this);
              const n = $(P(o, i));
              H(n) && S[n] && S[n].hasRendered && S[n].destroy(),
                P(o, i, this.index),
                (o.innerHTML = p.emptyHTML),
                e.skipClone || o.offsetWidth || this.temporaryDisplay(),
                this.getChartSize();
              const h = this.chartHeight;
              let d = this.chartWidth;
              O(o, { overflow: 'hidden' }),
                this.styledMode ||
                  (r = R(
                    {
                      position: 'relative',
                      overflow: 'hidden',
                      width: `${d}px`,
                      height: `${h}px`,
                      textAlign: 'left',
                      lineHeight: 'normal',
                      zIndex: 0,
                      '-webkit-tap-highlight-color': 'rgba(0,0,0,0)',
                      userSelect: 'none',
                      'touch-action': 'manipulation',
                      outline: 'none',
                    },
                    e.style || {}
                  ));
              const c = L('div', { id: s }, r, o);
              (this.container = c),
                this.getChartSize(),
                d === this.chartWidth ||
                  ((d = this.chartWidth),
                  this.styledMode ||
                    O(c, { width: V(e.style?.width, `${d}px`) })),
                (this.containerBox = this.getContainerBox()),
                (this._cursor = c.style.cursor);
              const u = e.renderer || !M ? a.getRendererType(e.renderer) : l;
              if (
                ((this.renderer = new u(
                  c,
                  d,
                  h,
                  void 0,
                  e.forExport,
                  t.exporting && t.exporting.allowHTML,
                  this.styledMode
                )),
                m(void 0, this),
                this.setClassName(e.className),
                this.styledMode)
              )
                for (const e in t.defs) this.renderer.definition(t.defs[e]);
              else this.renderer.setStyle(e.style);
              (this.renderer.chartIndex = this.index),
                N(this, 'afterGetContainer');
            }

            getMargins(t) {
              const { spacing: e, margin: i, titleOffset: s } = this;
              this.resetMargins(),
                s[0] &&
                  !D(i[0]) &&
                  (this.plotTop = Math.max(this.plotTop, s[0] + e[0])),
                s[2] &&
                  !D(i[2]) &&
                  (this.marginBottom = Math.max(
                    this.marginBottom,
                    s[2] + e[2]
                  )),
                this.legend &&
                  this.legend.display &&
                  this.legend.adjustMargins(i, e),
                N(this, 'getMargins'),
                t || this.getAxisMargins();
            }

            getAxisMargins() {
              const t = this;
              const e = (t.axisOffset = [0, 0, 0, 0]);
              const i = t.colorAxis;
              const s = t.margin;
              const r = function (t) {
                t.forEach(function (t) {
                  t.visible && t.getOffset();
                });
              };
              t.hasCartesianSeries ? r(t.axes) : i && i.length && r(i),
                C.forEach(function (i, r) {
                  D(s[r]) || (t[i] += e[r]);
                }),
                t.setChartSize();
            }

            getOptions() {
              return E(this.userOptions, x);
            }

            reflow(t) {
              const e = this;
              const i = e.containerBox;
              const s = e.getContainerBox();
              delete e.pointer?.chartPosition,
                !e.isPrinting &&
                  !e.isResizing &&
                  i &&
                  s.width &&
                  ((s.width !== i.width || s.height !== i.height) &&
                    (c.clearTimeout(e.reflowTimeout),
                    (e.reflowTimeout = K(
                      function () {
                        e.container && e.setSize(void 0, void 0, !1);
                      },
                      t ? 100 : 0
                    ))),
                  (e.containerBox = s));
            }

            setReflow() {
              const t = this;
              const e = (e) => {
                t.options?.chart.reflow && t.hasLoaded && t.reflow(e);
              };
              if (typeof ResizeObserver === 'function')
                new ResizeObserver(e).observe(t.renderTo);
              else {
                const t = A(w, 'resize', e);
                A(this, 'destroy', t);
              }
            }

            setSize(t, e, i) {
              const s = this;
              const r = s.renderer;
              (s.isResizing += 1), m(i, s);
              const o = r.globalAnimation;
              (s.oldChartHeight = s.chartHeight),
                (s.oldChartWidth = s.chartWidth),
                void 0 !== t && (s.options.chart.width = t),
                void 0 !== e && (s.options.chart.height = e),
                s.getChartSize();
              const {
                chartWidth: a,
                chartHeight: n,
                scrollablePixelsX: h = 0,
                scrollablePixelsY: l = 0,
              } = s;
              (s.isDirtyBox ||
                a !== s.oldChartWidth ||
                n !== s.oldChartHeight) &&
                (s.styledMode ||
                  (o ? g : O)(
                    s.container,
                    { width: `${a + h}px`, height: `${n + l}px` },
                    o
                  ),
                s.setChartSize(!0),
                r.setSize(a, n, o),
                s.axes.forEach(function (t) {
                  (t.isDirty = !0), t.setScale();
                }),
                (s.isDirtyLegend = !0),
                (s.isDirtyBox = !0),
                s.layOutTitles(),
                s.getMargins(),
                s.redraw(o),
                (s.oldChartHeight = void 0),
                N(s, 'resize'),
                setTimeout(() => {
                  s && N(s, 'endResize');
                }, f(o).duration)),
                (s.isResizing -= 1);
            }

            setChartSize(t) {
              let e;
              let i;
              let s;
              let r;
              const o = this.inverted;
              const a = this.renderer;
              const n = this.chartWidth;
              const h = this.chartHeight;
              const l = this.options.chart;
              const d = this.spacing;
              const c = this.clipOffset;
              (this.plotLeft = e = Math.round(this.plotLeft)),
                (this.plotTop = i = Math.round(this.plotTop)),
                (this.plotWidth = s =
                  Math.max(0, Math.round(n - e - this.marginRight))),
                (this.plotHeight = r =
                  Math.max(0, Math.round(h - i - this.marginBottom))),
                (this.plotSizeX = o ? r : s),
                (this.plotSizeY = o ? s : r),
                (this.plotBorderWidth = l.plotBorderWidth || 0),
                (this.spacingBox = a.spacingBox =
                  {
                    x: d[3],
                    y: d[0],
                    width: n - d[3] - d[1],
                    height: h - d[0] - d[2],
                  }),
                (this.plotBox = a.plotBox =
                  { x: e, y: i, width: s, height: r });
              const p = 2 * Math.floor(this.plotBorderWidth / 2);
              const u = Math.ceil(Math.max(p, c[3]) / 2);
              const g = Math.ceil(Math.max(p, c[0]) / 2);
              (this.clipBox = {
                x: u,
                y: g,
                width: Math.floor(this.plotSizeX - Math.max(p, c[1]) / 2 - u),
                height: Math.max(
                  0,
                  Math.floor(this.plotSizeY - Math.max(p, c[2]) / 2 - g)
                ),
              }),
                t ||
                  (this.axes.forEach(function (t) {
                    t.setAxisSize(), t.setAxisTranslation();
                  }),
                  a.alignElements()),
                N(this, 'afterSetChartSize', { skipAxes: t });
            }

            resetMargins() {
              N(this, 'resetMargins');
              const t = this;
              const e = t.options.chart;
              ['margin', 'spacing'].forEach(function (i) {
                const s = e[i];
                const r = X(s) ? s : [s, s, s, s];
                ['Top', 'Right', 'Bottom', 'Left'].forEach(function (s, o) {
                  t[i][o] = V(e[i + s], r[o]);
                });
              }),
                C.forEach(function (e, i) {
                  t[e] = V(t.margin[i], t.spacing[i]);
                }),
                (t.axisOffset = [0, 0, 0, 0]),
                (t.clipOffset = [0, 0, 0, 0]);
            }

            drawChartBox() {
              const t = this.options.chart;
              const e = this.renderer;
              const i = this.chartWidth;
              const s = this.chartHeight;
              const r = this.styledMode;
              const o = this.plotBGImage;
              const a = t.backgroundColor;
              const n = t.plotBackgroundColor;
              const h = t.plotBackgroundImage;
              const l = this.plotLeft;
              const d = this.plotTop;
              const c = this.plotWidth;
              const p = this.plotHeight;
              const u = this.plotBox;
              const g = this.clipRect;
              const f = this.clipBox;
              let m = this.chartBackground;
              let x = this.plotBackground;
              let y = this.plotBorder;
              let b;
              let v;
              let S;
              let k = 'animate';
              m ||
                ((this.chartBackground = m =
                  e.rect().addClass('highcharts-background').add()),
                (k = 'attr')),
                r
                  ? (b = v = m.strokeWidth())
                  : ((v = (b = t.borderWidth || 0) + (t.shadow ? 8 : 0)),
                    (S = { fill: a || 'none' }),
                    (b || m['stroke-width']) &&
                      ((S.stroke = t.borderColor), (S['stroke-width'] = b)),
                    m.attr(S).shadow(t.shadow)),
                m[k]({
                  x: v / 2,
                  y: v / 2,
                  width: i - v - (b % 2),
                  height: s - v - (b % 2),
                  r: t.borderRadius,
                }),
                (k = 'animate'),
                x ||
                  ((k = 'attr'),
                  (this.plotBackground = x =
                    e.rect().addClass('highcharts-plot-background').add())),
                x[k](u),
                !r &&
                  (x.attr({ fill: n || 'none' }).shadow(t.plotShadow),
                  h &&
                    (o
                      ? (h !== o.attr('href') && o.attr('href', h),
                        o.animate(u))
                      : (this.plotBGImage = e.image(h, l, d, c, p).add()))),
                g
                  ? g.animate({ width: f.width, height: f.height })
                  : (this.clipRect = e.clipRect(f)),
                (k = 'animate'),
                y ||
                  ((k = 'attr'),
                  (this.plotBorder = y =
                    e
                      .rect()
                      .addClass('highcharts-plot-border')
                      .attr({ zIndex: 1 })
                      .add())),
                r ||
                  y.attr({
                    stroke: t.plotBorderColor,
                    'stroke-width': t.plotBorderWidth || 0,
                    fill: 'none',
                  }),
                y[k](
                  y.crisp({ x: l, y: d, width: c, height: p }, -y.strokeWidth())
                ),
                (this.isDirtyBox = !1),
                N(this, 'afterDrawChartBox');
            }

            propFromSeries() {
              let t;
              let e;
              let i;
              const s = this;
              const r = s.options.chart;
              const o = s.options.series;
              ['inverted', 'angular', 'polar'].forEach(function (a) {
                for (
                  e = T[r.type],
                    i = r[a] || (e && e.prototype[a]),
                    t = o && o.length;
                  !i && t--;

                )
                  (e = T[o[t].type]) && e.prototype[a] && (i = !0);
                s[a] = i;
              });
            }

            linkSeries(t) {
              const e = this;
              const i = e.series;
              i.forEach(function (t) {
                t.linkedSeries.length = 0;
              }),
                i.forEach(function (t) {
                  const { linkedTo: i } = t.options;
                  if (F(i)) {
                    let s;
                    (s =
                      i === ':previous' ? e.series[t.index - 1] : e.get(i)) &&
                      s.linkedParent !== t &&
                      (s.linkedSeries.push(t),
                      (t.linkedParent = s),
                      s.enabledDataSorting && t.setDataSortingOptions(),
                      (t.visible = V(
                        t.options.visible,
                        s.options.visible,
                        t.visible
                      )));
                  }
                }),
                N(this, 'afterLinkSeries', { isUpdating: t });
            }

            renderSeries() {
              this.series.forEach(function (t) {
                t.translate(), t.render();
              });
            }

            render() {
              const t = this.axes;
              const e = this.colorAxis;
              const i = this.renderer;
              const s = this.options.chart.axisLayoutRuns || 2;
              const r = (t) => {
                t.forEach((t) => {
                  t.visible && t.render();
                });
              };
              let o = 0;
              let a = !0;
              let n;
              let h = 0;
              for (const e of (this.setTitle(),
              N(this, 'beforeMargins'),
              this.getStacks?.(),
              this.getMargins(!0),
              this.setChartSize(),
              t)) {
                const { options: t } = e;
                const { labels: i } = t;
                if (
                  e.horiz &&
                  e.visible &&
                  i.enabled &&
                  e.series.length &&
                  e.coll !== 'colorAxis' &&
                  !this.polar
                ) {
                  (o = t.tickLength), e.createGroups();
                  const s = new u(e, 0, '', !0);
                  const r = s.createLabel('x', i);
                  if (
                    (s.destroy(),
                    r &&
                      V(i.reserveSpace, !H(t.crossing)) &&
                      (o =
                        r.getBBox().height +
                        i.distance +
                        Math.max(t.offset || 0, 0)),
                    o)
                  ) {
                    r?.destroy();
                    break;
                  }
                }
              }
              for (
                this.plotHeight = Math.max(this.plotHeight - o, 0);
                (a || n || s > 1) && h < s;

              ) {
                const e = this.plotWidth;
                const i = this.plotHeight;
                for (const e of t)
                  h === 0
                    ? e.setScale()
                    : ((e.horiz && a) || (!e.horiz && n)) &&
                      e.setTickInterval(!0);
                h === 0 ? this.getAxisMargins() : this.getMargins(),
                  (a = e / this.plotWidth > (h ? 1 : 1.1)),
                  (n = i / this.plotHeight > (h ? 1 : 1.05)),
                  h++;
              }
              this.drawChartBox(),
                this.hasCartesianSeries ? r(t) : e && e.length && r(e),
                this.seriesGroup ||
                  (this.seriesGroup = i
                    .g('series-group')
                    .attr({ zIndex: 3 })
                    .shadow(this.options.chart.seriesGroupShadow)
                    .add()),
                this.renderSeries(),
                this.addCredits(),
                this.setResponsive && this.setResponsive(),
                (this.hasRendered = !0);
            }

            addCredits(t) {
              const e = this;
              const i = Y(!0, this.options.credits, t);
              i.enabled &&
                !this.credits &&
                ((this.credits = this.renderer
                  .text(i.text + (this.mapCredits || ''), 0, 0)
                  .addClass('highcharts-credits')
                  .on('click', function () {
                    i.href && (w.location.href = i.href);
                  })
                  .attr({ align: i.position.align, zIndex: 8 })),
                e.styledMode || this.credits.css(i.style),
                this.credits.add().align(i.position),
                (this.credits.update = function (t) {
                  (e.credits = e.credits.destroy()), e.addCredits(t);
                }));
            }

            destroy() {
              let t;
              const e = this;
              const i = e.axes;
              const s = e.series;
              const r = e.container;
              const a = r && r.parentNode;
              for (
                N(e, 'destroy'),
                  e.renderer.forExport ? j(S, e) : (S[e.index] = void 0),
                  o.chartCount--,
                  e.renderTo.removeAttribute('data-highcharts-chart'),
                  _(e),
                  t = i.length;
                t--;

              )
                i[t] = i[t].destroy();
              for (
                this.scroller &&
                  this.scroller.destroy &&
                  this.scroller.destroy(),
                  t = s.length;
                t--;

              )
                s[t] = s[t].destroy();
              [
                'title',
                'subtitle',
                'chartBackground',
                'plotBackground',
                'plotBGImage',
                'plotBorder',
                'seriesGroup',
                'clipRect',
                'credits',
                'pointer',
                'rangeSelector',
                'legend',
                'resetZoomButton',
                'tooltip',
                'renderer',
              ].forEach(function (t) {
                const i = e[t];
                i && i.destroy && (e[t] = i.destroy());
              }),
                r && ((r.innerHTML = p.emptyHTML), _(r), a && I(r)),
                U(e, function (t, i) {
                  delete e[i];
                });
            }

            firstRender() {
              const t = this;
              const e = t.options;
              t.getContainer(),
                t.resetMargins(),
                t.setChartSize(),
                t.propFromSeries(),
                t.getAxes();
              const i = G(e.series) ? e.series : [];
              (e.series = []),
                i.forEach(function (e) {
                  t.initSeries(e);
                }),
                t.linkSeries(),
                t.setSortedData(),
                N(t, 'beforeRender'),
                t.render(),
                t.pointer?.getChartPosition(),
                t.renderer.imgCount || t.hasLoaded || t.onload(),
                t.temporaryDisplay(!0);
            }

            onload() {
              this.callbacks.concat([this.callback]).forEach(function (t) {
                t && void 0 !== this.index && t.apply(this, [this]);
              }, this),
                N(this, 'load'),
                N(this, 'render'),
                D(this.index) && this.setReflow(),
                this.warnIfA11yModuleNotLoaded(),
                (this.hasLoaded = !0);
            }

            warnIfA11yModuleNotLoaded() {
              const { options: t, title: e } = this;
              !t ||
                this.accessibility ||
                (this.renderer.boxWrapper.attr({
                  role: 'img',
                  'aria-label': ((e && e.element.textContent) || '').replace(
                    /</g,
                    '&lt;'
                  ),
                }),
                (t.accessibility && !1 === t.accessibility.enabled) ||
                  B(
                    'Highcharts warning: Consider including the "accessibility.js" module to make your chart more usable for people with disabilities. Set the "accessibility.enabled" option to false to remove this warning. See https://www.highcharts.com/docs/accessibility/accessibility-module.',
                    !1,
                    this
                  ));
            }

            addSeries(t, e, i) {
              let s;
              const r = this;
              return (
                t &&
                  ((e = V(e, !0)),
                  N(r, 'addSeries', { options: t }, function () {
                    (s = r.initSeries(t)),
                      (r.isDirtyLegend = !0),
                      r.linkSeries(),
                      s.enabledDataSorting && s.setData(t.data, !1),
                      N(r, 'afterAddSeries', { series: s }),
                      e && r.redraw(i);
                  })),
                s
              );
            }

            addAxis(t, e, i, s) {
              return this.createAxis(e ? 'xAxis' : 'yAxis', {
                axis: t,
                redraw: i,
                animation: s,
              });
            }

            addColorAxis(t, e, i) {
              return this.createAxis('colorAxis', {
                axis: t,
                redraw: e,
                animation: i,
              });
            }

            createAxis(t, i) {
              const s = new e(this, i.axis, t);
              return V(i.redraw, !0) && this.redraw(i.animation), s;
            }

            showLoading(t) {
              const e = this;
              const i = e.options;
              const s = i.loading;
              const r = function () {
                o &&
                  O(o, {
                    left: `${e.plotLeft}px`,
                    top: `${e.plotTop}px`,
                    width: `${e.plotWidth}px`,
                    height: `${e.plotHeight}px`,
                  });
              };
              let o = e.loadingDiv;
              let a = e.loadingSpan;
              o ||
                (e.loadingDiv = o =
                  L(
                    'div',
                    {
                      className: 'highcharts-loading highcharts-loading-hidden',
                    },
                    null,
                    e.container
                  )),
                a ||
                  ((e.loadingSpan = a =
                    L(
                      'span',
                      { className: 'highcharts-loading-inner' },
                      null,
                      o
                    )),
                  A(e, 'redraw', r)),
                (o.className = 'highcharts-loading'),
                p.setElementHTML(a, V(t, i.lang.loading, '')),
                e.styledMode ||
                  (O(o, R(s.style, { zIndex: 10 })),
                  O(a, s.labelStyle),
                  e.loadingShown ||
                    (O(o, { opacity: 0, display: '' }),
                    g(
                      o,
                      { opacity: s.style.opacity || 0.5 },
                      { duration: s.showDuration || 0 }
                    ))),
                (e.loadingShown = !0),
                r();
            }

            hideLoading() {
              const t = this.options;
              const e = this.loadingDiv;
              e &&
                ((e.className = 'highcharts-loading highcharts-loading-hidden'),
                this.styledMode ||
                  g(
                    e,
                    { opacity: 0 },
                    {
                      duration: t.loading.hideDuration || 100,
                      complete() {
                        O(e, { display: 'none' });
                      },
                    }
                  )),
                (this.loadingShown = !1);
            }

            update(t, e, i, s) {
              let r;
              let o;
              let a;
              const n = this;
              const h = {
                credits: 'addCredits',
                title: 'setTitle',
                subtitle: 'setSubtitle',
                caption: 'setCaption',
              };
              const l = t.isResponsiveOptions;
              const c = [];
              N(n, 'update', { options: t }),
                l || n.setResponsive(!1, !0),
                (t = E(t, n.options)),
                (n.userOptions = Y(n.userOptions, t));
              const p = t.chart;
              p &&
                (Y(!0, n.options.chart, p),
                this.setZoomOptions(),
                'className' in p && n.setClassName(p.className),
                ('inverted' in p || 'polar' in p || 'type' in p) &&
                  (n.propFromSeries(), (r = !0)),
                'alignTicks' in p && (r = !0),
                'events' in p && v(this, p),
                U(p, function (t, e) {
                  n.propsRequireUpdateSeries.indexOf(`chart.${e}`) !== -1 &&
                    (o = !0),
                    n.propsRequireDirtyBox.indexOf(e) !== -1 &&
                      (n.isDirtyBox = !0),
                    n.propsRequireReflow.indexOf(e) === -1 ||
                      ((n.isDirtyBox = !0), l || (a = !0));
                }),
                !n.styledMode &&
                  p.style &&
                  n.renderer.setStyle(n.options.chart.style || {})),
                !n.styledMode && t.colors && (this.options.colors = t.colors),
                t.time &&
                  (this.time === y && (this.time = new d(t.time)),
                  Y(!0, n.options.time, t.time)),
                U(t, function (e, i) {
                  n[i] && typeof n[i].update === 'function'
                    ? n[i].update(e, !1)
                    : typeof n[h[i]] === 'function'
                      ? n[h[i]](e)
                      : i !== 'colors' &&
                        n.collectionsWithUpdate.indexOf(i) === -1 &&
                        Y(!0, n.options[i], t[i]),
                    i !== 'chart' &&
                      n.propsRequireUpdateSeries.indexOf(i) !== -1 &&
                      (o = !0);
                }),
                this.collectionsWithUpdate.forEach(function (e) {
                  t[e] &&
                    (q(t[e]).forEach(function (t, s) {
                      let r;
                      const o = D(t.id);
                      o && (r = n.get(t.id)),
                        !r &&
                          n[e] &&
                          (r = n[e][V(t.index, s)]) &&
                          ((o && D(r.options.id)) || r.options.isInternal) &&
                          (r = void 0),
                        r &&
                          r.coll === e &&
                          (r.update(t, !1), i && (r.touched = !0)),
                        !r &&
                          i &&
                          n.collectionsWithInit[e] &&
                          (n.collectionsWithInit[e][0].apply(
                            n,
                            [t]
                              .concat(n.collectionsWithInit[e][1] || [])
                              .concat([!1])
                          ).touched = !0);
                    }),
                    i &&
                      n[e].forEach(function (t) {
                        t.touched || t.options.isInternal
                          ? delete t.touched
                          : c.push(t);
                      }));
                }),
                c.forEach(function (t) {
                  t.chart && t.remove && t.remove(!1);
                }),
                r &&
                  n.axes.forEach(function (t) {
                    t.update({}, !1);
                  }),
                o &&
                  n.getSeriesOrderByLinks().forEach(function (t) {
                    t.chart && t.update({}, !1);
                  }, this);
              const u = p && p.width;
              const g =
                p && (F(p.height) ? Z(p.height, u || n.chartWidth) : p.height);
              a || (H(u) && u !== n.chartWidth) || (H(g) && g !== n.chartHeight)
                ? n.setSize(u, g, s)
                : V(e, !0) && n.redraw(s),
                N(n, 'afterUpdate', { options: t, redraw: e, animation: s });
            }

            setSubtitle(t, e) {
              this.applyDescription('subtitle', t), this.layOutTitles(e);
            }

            setCaption(t, e) {
              this.applyDescription('caption', t), this.layOutTitles(e);
            }

            showResetZoom() {
              const t = this;
              const e = x.lang;
              const i = t.zooming.resetButton;
              const s = i.theme;
              const r =
                i.relativeTo === 'chart' || i.relativeTo === 'spacingBox'
                  ? null
                  : 'plotBox';
              function o() {
                t.zoomOut();
              }
              N(this, 'beforeShowResetZoom', null, function () {
                t.resetZoomButton = t.renderer
                  .button(e.resetZoom, null, null, o, s)
                  .attr({ align: i.position.align, title: e.resetZoomTitle })
                  .addClass('highcharts-reset-zoom')
                  .add()
                  .align(i.position, !1, r);
              }),
                N(this, 'afterShowResetZoom');
            }

            zoomOut() {
              N(this, 'selection', { resetSelection: !0 }, () =>
                this.transform({ reset: !0, trigger: 'zoom' })
              );
            }

            pan(t, e) {
              const i = this;
              const s = typeof e === 'object' ? e : { enabled: e, type: 'x' };
              const r = s.type;
              const o =
                r &&
                i[{ x: 'xAxis', xy: 'axes', y: 'yAxis' }[r]].filter(
                  (t) => t.options.panningEnabled && !t.options.isInternal
                );
              const a = i.options.chart;
              a?.panning && (a.panning = s),
                N(this, 'pan', { originalEvent: t }, () => {
                  i.transform({
                    axes: o,
                    event: t,
                    to: {
                      x: t.chartX - (i.mouseDownX || 0),
                      y: t.chartY - (i.mouseDownY || 0),
                    },
                    trigger: 'pan',
                  }),
                    O(i.container, { cursor: 'move' });
                });
            }

            transform(t) {
              const {
                axes: e = this.axes,
                event: i,
                from: s = {},
                reset: r,
                selection: o,
                to: a = {},
                trigger: n,
              } = t;
              const { inverted: h } = this;
              let l = !1;
              let d;
              for (const t of (this.hoverPoints?.forEach((t) => t.setState()),
              e)) {
                const {
                  horiz: e,
                  len: c,
                  minPointOffset: p = 0,
                  options: u,
                  reversed: g,
                } = t;
                const f = e ? 'width' : 'height';
                const m = e ? 'x' : 'y';
                const x = a[f] || t.len;
                const y = s[f] || t.len;
                const b = Math.abs(x) < 10 ? 1 : x / y;
                const v = (s[m] || 0) + y / 2 - t.pos;
                const S = v - ((a[m] ?? t.pos) + x / 2 - t.pos) / b;
                const k = (g && !h) || (!g && h) ? -1 : 1;
                if (!r && (v < 0 || v > t.len)) continue;
                let C = t.toValue(S, !0) + (o ? 0 : p * k);
                let M = t.toValue(S + c / b, !0) - (o ? 0 : p * k || 0);
                let w = t.allExtremes;
                if (
                  (C > M && ([C, M] = [M, C]),
                  b === 1 && !r && t.coll === 'yAxis' && !w)
                ) {
                  for (const e of t.series) {
                    const t = e.getExtremes(e.getProcessedData(!0).yData, !0);
                    w ??
                      (w = {
                        dataMin: Number.MAX_VALUE,
                        dataMax: -Number.MAX_VALUE,
                      }),
                      H(t.dataMin) &&
                        H(t.dataMax) &&
                        ((w.dataMin = Math.min(t.dataMin, w.dataMin)),
                        (w.dataMax = Math.max(t.dataMax, w.dataMax)));
                  }
                  t.allExtremes = w;
                }
                const {
                  dataMin: T,
                  dataMax: A,
                  min: P,
                  max: L,
                } = R(t.getExtremes(), w || {});
                const O = T ?? u.min;
                const E = A ?? u.max;
                const I = M - C;
                const j = t.categories ? 0 : Math.min(I, E - O);
                const B = O - j * (D(u.min) ? 0 : u.minPadding);
                const z = E + j * (D(u.max) ? 0 : u.maxPadding);
                const N =
                  t.allowZoomOutside || b === 1 || (n !== 'zoom' && b > 1);
                const W = Math.min(u.min ?? B, B, N ? P : B);
                const G = Math.max(u.max ?? z, z, N ? L : z);
                (!t.isOrdinal || b !== 1 || r) &&
                  (C < W && ((C = W), b >= 1 && (M = C + I)),
                  M > G && ((M = G), b >= 1 && (C = M - I)),
                  (r ||
                    (t.series.length &&
                      (C !== P || M !== L) &&
                      C >= W &&
                      M <= G)) &&
                    (o
                      ? o[t.coll].push({ axis: t, min: C, max: M })
                      : ((t.isPanning = n !== 'zoom'),
                        t.setExtremes(r ? void 0 : C, r ? void 0 : M, !1, !1, {
                          move: S,
                          trigger: n,
                          scale: b,
                        }),
                        !r &&
                          (C > W || M < G) &&
                          n !== 'mousewheel' &&
                          (d = !0)),
                    (l = !0)),
                  i &&
                    (this[e ? 'mouseDownX' : 'mouseDownY'] =
                      i[e ? 'chartX' : 'chartY']));
              }
              return (
                l &&
                  (o
                    ? N(this, 'selection', o, () => {
                        delete t.selection,
                          (t.trigger = 'zoom'),
                          this.transform(t);
                      })
                    : (d && !this.resetZoomButton
                        ? this.showResetZoom()
                        : !d &&
                          this.resetZoomButton &&
                          (this.resetZoomButton =
                            this.resetZoomButton.destroy()),
                      this.redraw(
                        n === 'zoom' &&
                          (this.options.chart.animation ??
                            this.pointCount < 100)
                      ))),
                l
              );
            }
          }
          return (
            R(Q.prototype, {
              callbacks: [],
              collectionsWithInit: {
                xAxis: [Q.prototype.addAxis, [!0]],
                yAxis: [Q.prototype.addAxis, [!1]],
                series: [Q.prototype.addSeries],
              },
              collectionsWithUpdate: ['xAxis', 'yAxis', 'series'],
              propsRequireDirtyBox: [
                'backgroundColor',
                'borderColor',
                'borderWidth',
                'borderRadius',
                'plotBackgroundColor',
                'plotBackgroundImage',
                'plotBorderColor',
                'plotBorderWidth',
                'plotShadow',
                'shadow',
              ],
              propsRequireReflow: [
                'margin',
                'marginTop',
                'marginRight',
                'marginBottom',
                'marginLeft',
                'spacing',
                'spacingTop',
                'spacingRight',
                'spacingBottom',
                'spacingLeft',
              ],
              propsRequireUpdateSeries: [
                'chart.inverted',
                'chart.polar',
                'chart.ignoreHiddenSeries',
                'chart.type',
                'colors',
                'plotOptions',
                'time',
                'tooltip',
              ],
            }),
            Q
          );
        }
      ),
      i(
        e,
        'Extensions/ScrollablePlotArea.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/RendererRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s) {
          const { stop: r } = t;
          const { composed: o } = e;
          const {
            addEvent: a,
            createElement: n,
            css: h,
            defined: l,
            merge: d,
            pushUnique: c,
          } = s;
          function p() {
            let t = this.scrollablePlotArea;
            (this.scrollablePixelsX || this.scrollablePixelsY) &&
              !t &&
              (this.scrollablePlotArea = t = new g(this)),
              t?.applyFixed();
          }
          function u() {
            this.chart.scrollablePlotArea &&
              (this.chart.scrollablePlotArea.isDirty = !0);
          }
          class g {
            static compose(t, e, i) {
              c(o, this.compose) &&
                (a(t, 'afterInit', u),
                a(e, 'afterSetChartSize', (t) =>
                  this.afterSetSize(t.target, t)
                ),
                a(e, 'render', p),
                a(i, 'show', u));
            }

            static afterSetSize(t, e) {
              let i;
              let s;
              let r;
              const { minWidth: o, minHeight: a } =
                t.options.chart.scrollablePlotArea || {};
              const { clipBox: n, plotBox: h, inverted: c, renderer: p } = t;
              if (
                !p.forExport &&
                (o
                  ? ((t.scrollablePixelsX = i = Math.max(0, o - t.chartWidth)),
                    i &&
                      ((t.scrollablePlotBox = d(t.plotBox)),
                      (h.width = t.plotWidth += i),
                      (n[c ? 'height' : 'width'] += i),
                      (r = !0)))
                  : a &&
                    ((t.scrollablePixelsY = s = Math.max(0, a - t.chartHeight)),
                    l(s) &&
                      ((t.scrollablePlotBox = d(t.plotBox)),
                      (h.height = t.plotHeight += s),
                      (n[c ? 'width' : 'height'] += s),
                      (r = !1))),
                l(r) && !e.skipAxes)
              )
                for (const e of t.axes)
                  e.horiz === r && (e.setAxisSize(), e.setAxisTranslation());
            }

            constructor(t) {
              let e;
              const s = t.options.chart;
              const r = i.getRendererType();
              const o = s.scrollablePlotArea || {};
              const l = this.moveFixedElements.bind(this);
              const d = {
                WebkitOverflowScrolling: 'touch',
                overflowX: 'hidden',
                overflowY: 'hidden',
              };
              t.scrollablePixelsX && (d.overflowX = 'auto'),
                t.scrollablePixelsY && (d.overflowY = 'auto'),
                (this.chart = t);
              const c = (this.parentDiv = n(
                'div',
                { className: 'highcharts-scrolling-parent' },
                { position: 'relative' },
                t.renderTo
              ));
              const p = (this.scrollingContainer = n(
                'div',
                { className: 'highcharts-scrolling' },
                d,
                c
              ));
              const u = (this.innerContainer = n(
                'div',
                { className: 'highcharts-inner-container' },
                void 0,
                p
              ));
              const g = (this.fixedDiv = n(
                'div',
                { className: 'highcharts-fixed' },
                {
                  position: 'absolute',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                  zIndex: (s.style?.zIndex || 0) + 2,
                  top: 0,
                },
                void 0,
                !0
              ));
              const f = (this.fixedRenderer = new r(
                g,
                t.chartWidth,
                t.chartHeight,
                s.style
              ));
              (this.mask = f
                .path()
                .attr({
                  fill: s.backgroundColor || '#fff',
                  'fill-opacity': o.opacity ?? 0.85,
                  zIndex: -1,
                })
                .addClass('highcharts-scrollable-mask')
                .add()),
                p.parentNode.insertBefore(g, p),
                h(t.renderTo, { overflow: 'visible' }),
                a(t, 'afterShowResetZoom', l),
                a(t, 'afterApplyDrilldown', l),
                a(t, 'afterLayOutTitles', l),
                a(p, 'scroll', () => {
                  const { pointer: i, hoverPoint: s } = t;
                  i &&
                    (delete i.chartPosition,
                    s && (e = s),
                    i.runPointActions(void 0, e, !0));
                }),
                u.appendChild(t.container);
            }

            applyFixed() {
              const {
                chart: t,
                fixedRenderer: e,
                isDirty: i,
                scrollingContainer: s,
              } = this;
              const {
                axisOffset: o,
                chartWidth: a,
                chartHeight: n,
                container: d,
                plotHeight: c,
                plotLeft: p,
                plotTop: u,
                plotWidth: g,
                scrollablePixelsX: f = 0,
                scrollablePixelsY: m = 0,
              } = t;
              const { scrollPositionX: x = 0, scrollPositionY: y = 0 } =
                t.options.chart.scrollablePlotArea || {};
              const b = a + f;
              const v = n + m;
              e.setSize(a, n),
                (i ?? !0) && ((this.isDirty = !1), this.moveFixedElements()),
                r(t.container),
                h(d, { width: `${b}px`, height: `${v}px` }),
                t.renderer.boxWrapper.attr({
                  width: b,
                  height: v,
                  viewBox: [0, 0, b, v].join(' '),
                }),
                t.chartBackground?.attr({ width: b, height: v }),
                h(s, { width: `${a}px`, height: `${n}px` }),
                l(i) || ((s.scrollLeft = f * x), (s.scrollTop = m * y));
              const S = u - o[0] - 1;
              const k = p - o[3] - 1;
              const C = u + c + o[2] + 1;
              const M = p + g + o[1] + 1;
              const w = p + g - f;
              const T = u + c - m;
              let A = [['M', 0, 0]];
              f
                ? (A = [
                    ['M', 0, S],
                    ['L', p - 1, S],
                    ['L', p - 1, C],
                    ['L', 0, C],
                    ['Z'],
                    ['M', w, S],
                    ['L', a, S],
                    ['L', a, C],
                    ['L', w, C],
                    ['Z'],
                  ])
                : m &&
                  (A = [
                    ['M', k, 0],
                    ['L', k, u - 1],
                    ['L', M, u - 1],
                    ['L', M, 0],
                    ['Z'],
                    ['M', k, T],
                    ['L', k, n],
                    ['L', M, n],
                    ['L', M, T],
                    ['Z'],
                  ]),
                t.redrawTrigger !== 'adjustHeight' && this.mask.attr({ d: A });
            }

            moveFixedElements() {
              let t;
              const {
                container: e,
                inverted: i,
                scrollablePixelsX: s,
                scrollablePixelsY: r,
              } = this.chart;
              const o = this.fixedRenderer;
              const a = [
                '.highcharts-breadcrumbs-group',
                '.highcharts-contextbutton',
                '.highcharts-caption',
                '.highcharts-credits',
                '.highcharts-legend',
                '.highcharts-legend-checkbox',
                '.highcharts-navigator-series',
                '.highcharts-navigator-xaxis',
                '.highcharts-navigator-yaxis',
                '.highcharts-navigator',
                '.highcharts-reset-zoom',
                '.highcharts-drillup-button',
                '.highcharts-scrollbar',
                '.highcharts-subtitle',
                '.highcharts-title',
              ];
              for (const n of (s && !i
                ? (t = '.highcharts-yaxis')
                : s && i
                  ? (t = '.highcharts-xaxis')
                  : r && !i
                    ? (t = '.highcharts-xaxis')
                    : r && i && (t = '.highcharts-yaxis'),
              t &&
                a.push(
                  `${t}:not(.highcharts-radial-axis)`,
                  `${t}-labels:not(.highcharts-radial-axis-labels)`
                ),
              a))
                [].forEach.call(e.querySelectorAll(n), (t) => {
                  (t.namespaceURI === o.SVG_NS
                    ? o.box
                    : o.box.parentNode
                  ).appendChild(t),
                    (t.style.pointerEvents = 'auto');
                });
            }
          }
          return g;
        }
      ),
      i(
        e,
        'Core/Axis/Stacking/StackItem.js',
        [
          e['Core/Templating.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { format: s } = t;
          const { series: r } = e;
          const {
            destroyObjectProperties: o,
            fireEvent: a,
            isNumber: n,
            pick: h,
          } = i;
          return class {
            constructor(t, e, i, s, r) {
              const o = t.chart.inverted;
              const a = t.reversed;
              this.axis = t;
              const n = (this.isNegative = !!i != !!a);
              (this.options = e = e || {}),
                (this.x = s),
                (this.total = null),
                (this.cumulative = null),
                (this.points = {}),
                (this.hasValidPoints = !1),
                (this.stack = r),
                (this.leftCliff = 0),
                (this.rightCliff = 0),
                (this.alignOptions = {
                  align: e.align || (o ? (n ? 'left' : 'right') : 'center'),
                  verticalAlign:
                    e.verticalAlign || (o ? 'middle' : n ? 'bottom' : 'top'),
                  y: e.y,
                  x: e.x,
                }),
                (this.textAlign =
                  e.textAlign || (o ? (n ? 'right' : 'left') : 'center'));
            }

            destroy() {
              o(this, this.axis);
            }

            render(t) {
              const e = this.axis.chart;
              const i = this.options;
              const r = i.format;
              const o = r ? s(r, this, e) : i.formatter.call(this);
              if (this.label)
                this.label.attr({ text: o, visibility: 'hidden' });
              else {
                this.label = e.renderer.label(
                  o,
                  null,
                  void 0,
                  i.shape,
                  void 0,
                  void 0,
                  i.useHTML,
                  !1,
                  'stack-labels'
                );
                const s = {
                  r: i.borderRadius || 0,
                  text: o,
                  padding: h(i.padding, 5),
                  visibility: 'hidden',
                };
                e.styledMode ||
                  ((s.fill = i.backgroundColor),
                  (s.stroke = i.borderColor),
                  (s['stroke-width'] = i.borderWidth),
                  this.label.css(i.style || {})),
                  this.label.attr(s),
                  this.label.added || this.label.add(t);
              }
              (this.label.labelrank = e.plotSizeY), a(this, 'afterRender');
            }

            setOffset(t, e, i, s, o, l) {
              const {
                alignOptions: d,
                axis: c,
                label: p,
                options: u,
                textAlign: g,
              } = this;
              const f = c.chart;
              const m = this.getStackBox({
                xOffset: t,
                width: e,
                boxBottom: i,
                boxTop: s,
                defaultX: o,
                xAxis: l,
              });
              const { verticalAlign: x } = d;
              if (p && m) {
                const t = p.getBBox(void 0, 0);
                const e = p.padding;
                let i = h(u.overflow, 'justify') === 'justify';
                let s;
                (d.x = u.x || 0), (d.y = u.y || 0);
                const { x: o, y: a } = this.adjustStackPosition({
                  labelBox: t,
                  verticalAlign: x,
                  textAlign: g,
                });
                (m.x -= o),
                  (m.y -= a),
                  p.align(d, !1, m),
                  (s = f.isInsidePlot(
                    p.alignAttr.x + d.x + o,
                    p.alignAttr.y + d.y + a
                  )) || (i = !1),
                  i &&
                    r.prototype.justifyDataLabel.call(
                      c,
                      p,
                      d,
                      p.alignAttr,
                      t,
                      m
                    ),
                  p.attr({
                    x: p.alignAttr.x,
                    y: p.alignAttr.y,
                    rotation: u.rotation,
                    rotationOriginX:
                      t.width *
                      { left: 0, center: 0.5, right: 1 }[
                        u.textAlign || 'center'
                      ],
                    rotationOriginY: t.height / 2,
                  }),
                  h(!i && u.crop, !0) &&
                    (s =
                      n(p.x) &&
                      n(p.y) &&
                      f.isInsidePlot(p.x - e + (p.width || 0), p.y) &&
                      f.isInsidePlot(p.x + e, p.y)),
                  p[s ? 'show' : 'hide']();
              }
              a(this, 'afterSetOffset', { xOffset: t, width: e });
            }

            adjustStackPosition({
              labelBox: t,
              verticalAlign: e,
              textAlign: i,
            }) {
              const s = {
                bottom: 0,
                middle: 1,
                top: 2,
                right: 1,
                center: 0,
                left: -1,
              };
              const r = s[e];
              const o = s[i];
              return {
                x: t.width / 2 + (t.width / 2) * o,
                y: (t.height / 2) * r,
              };
            }

            getStackBox(t) {
              const e = this.axis;
              const i = e.chart;
              const {
                boxTop: s,
                defaultX: r,
                xOffset: o,
                width: a,
                boxBottom: l,
              } = t;
              const d = e.stacking.usePercentage ? 100 : h(s, this.total, 0);
              const c = e.toPixels(d);
              const p = t.xAxis || i.xAxis[0];
              const u = h(r, p.translate(this.x)) + o;
              const g = Math.abs(
                c -
                  e.toPixels(
                    l ||
                      (n(e.min) &&
                        e.logarithmic &&
                        e.logarithmic.lin2log(e.min)) ||
                      0
                  )
              );
              const f = i.inverted;
              const m = this.isNegative;
              return f
                ? {
                    x: (m ? c : c - g) - i.plotLeft,
                    y: p.height - u - a,
                    width: g,
                    height: a,
                  }
                : {
                    x: u + p.transB - i.plotLeft,
                    y: (m ? c - g : c) - i.plotTop,
                    width: a,
                    height: g,
                  };
            }
          };
        }
      ),
      i(
        e,
        'Core/Axis/Stacking/StackingAxis.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Axis/Axis.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Axis/Stacking/StackItem.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r) {
          let o;
          const { getDeferredAnimation: a } = t;
          const {
            series: { prototype: n },
          } = i;
          const {
            addEvent: h,
            correctFloat: l,
            defined: d,
            destroyObjectProperties: c,
            fireEvent: p,
            isArray: u,
            isNumber: g,
            objectEach: f,
            pick: m,
          } = r;
          function x() {
            const t = this.inverted;
            this.axes.forEach((t) => {
              t.stacking &&
                t.stacking.stacks &&
                t.hasVisibleSeries &&
                (t.stacking.oldStacks = t.stacking.stacks);
            }),
              this.series.forEach((e) => {
                const i = (e.xAxis && e.xAxis.options) || {};
                e.options.stacking &&
                  e.reserveSpace() &&
                  (e.stackKey = [
                    e.type,
                    m(e.options.stack, ''),
                    t ? i.top : i.left,
                    t ? i.height : i.width,
                  ].join(','));
              });
          }
          function y() {
            const t = this.stacking;
            if (t) {
              const e = t.stacks;
              f(e, (t, i) => {
                c(t), delete e[i];
              }),
                t.stackTotalGroup?.destroy();
            }
          }
          function b() {
            this.stacking || (this.stacking = new w(this));
          }
          function v(t, e, i, s) {
            return (
              !d(t) || t.x !== e || (s && t.stackKey !== s)
                ? (t = { x: e, index: 0, key: s, stackKey: s })
                : t.index++,
              (t.key = [i, e, t.index].join(',')),
              t
            );
          }
          function S() {
            let t;
            const e = this;
            const i = e.yAxis;
            const s = e.stackKey || '';
            const r = i.stacking.stacks;
            const o = e.processedXData;
            const a = e.options.stacking;
            const n = e[`${a}Stacker`];
            n &&
              [s, `-${s}`].forEach((i) => {
                let s = o.length;
                let a;
                let h;
                let l;
                for (; s--; )
                  (a = o[s]),
                    (t = e.getStackIndicator(t, a, e.index, i)),
                    (h = r[i]?.[a]),
                    (l = h?.points[t.key || '']) && n.call(e, l, h, s);
              });
          }
          function k(t, e, i) {
            const s = e.total ? 100 / e.total : 0;
            (t[0] = l(t[0] * s)),
              (t[1] = l(t[1] * s)),
              (this.stackedYData[i] = t[1]);
          }
          function C(t) {
            (this.is('column') || this.is('columnrange')) &&
              (this.options.centerInCategory &&
              !this.options.stacking &&
              this.chart.series.length > 1
                ? n.setStackedPoints.call(this, t, 'group')
                : t.stacking.resetStacks());
          }
          function M(t, e) {
            let i;
            let r;
            let o;
            let a;
            let n;
            let h;
            let c;
            let p;
            let g;
            const f = e || this.options.stacking;
            if (
              !f ||
              !this.reserveSpace() ||
              ({ group: 'xAxis' }[f] || 'yAxis') !== t.coll
            )
              return;
            const x = this.processedXData;
            const y = this.processedYData;
            const b = [];
            const v = y.length;
            const S = this.options;
            const k = S.threshold || 0;
            const C = S.startFromThreshold ? k : 0;
            const M = S.stack;
            const w = e ? `${this.type},${f}` : this.stackKey || '';
            const T = `-${w}`;
            const A = this.negStacks;
            const P = t.stacking;
            const L = P.stacks;
            const O = P.oldStacks;
            for (P.stacksTouched += 1, c = 0; c < v; c++) {
              (p = x[c]),
                (g = y[c]),
                (h = (i = this.getStackIndicator(i, p, this.index)).key || ''),
                L[(n = (r = A && g < (C ? 0 : k)) ? T : w)] || (L[n] = {}),
                L[n][p] ||
                  (O[n]?.[p]
                    ? ((L[n][p] = O[n][p]), (L[n][p].total = null))
                    : (L[n][p] = new s(t, t.options.stackLabels, !!r, p, M))),
                (o = L[n][p]),
                g !== null
                  ? ((o.points[h] = o.points[this.index] =
                      [m(o.cumulative, C)]),
                    d(o.cumulative) || (o.base = h),
                    (o.touched = P.stacksTouched),
                    i.index > 0 &&
                      !1 === this.singleStacks &&
                      (o.points[h][0] = o.points[`${this.index},${p},0`][0]))
                  : (delete o.points[h], delete o.points[this.index]);
              let e = o.total || 0;
              f === 'percent'
                ? ((a = r ? w : T),
                  (e =
                    A && L[a]?.[p]
                      ? ((a = L[a][p]).total =
                          Math.max(a.total || 0, e) + Math.abs(g) || 0)
                      : l(e + (Math.abs(g) || 0))))
                : f === 'group'
                  ? (u(g) && (g = g[0]), g !== null && e++)
                  : (e = l(e + (g || 0))),
                f === 'group'
                  ? (o.cumulative = (e || 1) - 1)
                  : (o.cumulative = l(m(o.cumulative, C) + (g || 0))),
                (o.total = e),
                g !== null &&
                  (o.points[h].push(o.cumulative),
                  (b[c] = o.cumulative),
                  (o.hasValidPoints = !0));
            }
            f === 'percent' && (P.usePercentage = !0),
              f !== 'group' && (this.stackedYData = b),
              (P.oldStacks = {});
          }
          class w {
            constructor(t) {
              (this.oldStacks = {}),
                (this.stacks = {}),
                (this.stacksTouched = 0),
                (this.axis = t);
            }

            buildStacks() {
              let t;
              let e;
              const i = this.axis;
              const s = i.series;
              const r = i.coll === 'xAxis';
              const o = i.options.reversedStacks;
              const a = s.length;
              for (this.resetStacks(), this.usePercentage = !1, e = a; e--; )
                (t = s[o ? e : a - e - 1]),
                  r && t.setGroupedPoints(i),
                  t.setStackedPoints(i);
              if (!r) for (e = 0; e < a; e++) s[e].modifyStacks();
              p(i, 'afterBuildStacks');
            }

            cleanStacks() {
              this.oldStacks &&
                ((this.stacks = this.oldStacks),
                f(this.stacks, (t) => {
                  f(t, (t) => {
                    t.cumulative = t.total;
                  });
                }));
            }

            resetStacks() {
              f(this.stacks, (t) => {
                f(t, (e, i) => {
                  g(e.touched) && e.touched < this.stacksTouched
                    ? (e.destroy(), delete t[i])
                    : ((e.total = null), (e.cumulative = null));
                });
              });
            }

            renderStackTotals() {
              const t = this.axis;
              const e = t.chart;
              const i = e.renderer;
              const s = this.stacks;
              const r = a(e, t.options.stackLabels?.animation || !1);
              const o = (this.stackTotalGroup =
                this.stackTotalGroup ||
                i.g('stack-labels').attr({ zIndex: 6, opacity: 0 }).add());
              o.translate(e.plotLeft, e.plotTop),
                f(s, (t) => {
                  f(t, (t) => {
                    t.render(o);
                  });
                }),
                o.animate({ opacity: 1 }, r);
            }
          }
          return (
            ((o || (o = {})).compose = function (t, e, i) {
              const s = e.prototype;
              const r = i.prototype;
              s.getStacks ||
                (h(t, 'init', b),
                h(t, 'destroy', y),
                (s.getStacks = x),
                (r.getStackIndicator = v),
                (r.modifyStacks = S),
                (r.percentStacker = k),
                (r.setGroupedPoints = C),
                (r.setStackedPoints = M));
            }),
            o
          );
        }
      ),
      i(
        e,
        'Series/Line/LineSeries.js',
        [
          e['Core/Series/Series.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { defined: s, merge: r, isObject: o } = i;
          class a extends t {
            drawGraph() {
              const t = this.options;
              const e = (this.gappedPath || this.getGraphPath).call(this);
              const i = this.chart.styledMode;
              [this, ...this.zones].forEach((s, a) => {
                let n;
                let h = s.graph;
                const l = h ? 'animate' : 'attr';
                const d = s.dashStyle || t.dashStyle;
                h
                  ? ((h.endX = this.preventGraphAnimation ? null : e.xMap),
                    h.animate({ d: e }))
                  : e.length &&
                    (s.graph = h =
                      this.chart.renderer
                        .path(e)
                        .addClass(
                          `highcharts-graph${
                            a ? ` highcharts-zone-graph-${a - 1} ` : ' '
                          }${(a && s.className) || ''}`
                        )
                        .attr({ zIndex: 1 })
                        .add(this.group)),
                  h &&
                    !i &&
                    ((n = {
                      stroke:
                        (!a && t.lineColor) ||
                        s.color ||
                        this.color ||
                        '#cccccc',
                      'stroke-width': t.lineWidth || 0,
                      fill: (this.fillGraph && this.color) || 'none',
                    }),
                    d
                      ? (n.dashstyle = d)
                      : t.linecap !== 'square' &&
                        (n['stroke-linecap'] = n['stroke-linejoin'] = 'round'),
                    h[l](n).shadow(
                      a < 2 &&
                        t.shadow &&
                        r(
                          { filterUnits: 'userSpaceOnUse' },
                          o(t.shadow) ? t.shadow : {}
                        )
                    )),
                  h && ((h.startX = e.xMap), (h.isArea = e.isArea));
              });
            }

            getGraphPath(t, e, i) {
              const r = this;
              const o = r.options;
              const a = [];
              const n = [];
              let h;
              let l = o.step;
              const d = (t = t || r.points).reversed;
              return (
                d && t.reverse(),
                (l = { right: 1, center: 2 }[l] || (l && 3)) &&
                  d &&
                  (l = 4 - l),
                (t = this.getValidPoints(
                  t,
                  !1,
                  !(o.connectNulls && !e && !i)
                )).forEach(function (d, c) {
                  let p;
                  const u = d.plotX;
                  const g = d.plotY;
                  const f = t[c - 1];
                  const m = d.isNull || typeof g !== 'number';
                  (d.leftCliff || (f && f.rightCliff)) && !i && (h = !0),
                    m && !s(e) && c > 0
                      ? (h = !o.connectNulls)
                      : m && !e
                        ? (h = !0)
                        : (c === 0 || h
                            ? (p = [['M', d.plotX, d.plotY]])
                            : r.getPointSpline
                              ? (p = [r.getPointSpline(t, d, c)])
                              : l
                                ? (p =
                                    l === 1
                                      ? [['L', f.plotX, g]]
                                      : l === 2
                                        ? [
                                            ['L', (f.plotX + u) / 2, f.plotY],
                                            ['L', (f.plotX + u) / 2, g],
                                          ]
                                        : [['L', u, f.plotY]]).push(['L', u, g])
                                : (p = [['L', u, g]]),
                          n.push(d.x),
                          l && (n.push(d.x), l === 2 && n.push(d.x)),
                          a.push.apply(a, p),
                          (h = !1));
                }),
                (a.xMap = n),
                (r.graphPath = a),
                a
              );
            }
          }
          return (
            (a.defaultOptions = r(t.defaultOptions, {
              legendSymbol: 'lineMarker',
            })),
            e.registerSeriesType('line', a),
            a
          );
        }
      ),
      i(
        e,
        'Series/Area/AreaSeries.js',
        [e['Core/Series/SeriesRegistry.js'], e['Core/Utilities.js']],
        function (t, e) {
          const {
            seriesTypes: { line: i },
          } = t;
          const { extend: s, merge: r, objectEach: o, pick: a } = e;
          class n extends i {
            drawGraph() {
              (this.areaPath = []), super.drawGraph.apply(this);
              const { areaPath: t, options: e } = this;
              [this, ...this.zones].forEach((i, s) => {
                const r = {};
                const o = i.fillColor || e.fillColor;
                let a = i.area;
                const n = a ? 'animate' : 'attr';
                a
                  ? ((a.endX = this.preventGraphAnimation ? null : t.xMap),
                    a.animate({ d: t }))
                  : ((r.zIndex = 0),
                    ((a = i.area =
                      this.chart.renderer
                        .path(t)
                        .addClass(
                          `highcharts-area${
                            s ? ` highcharts-zone-area-${s - 1} ` : ' '
                          }${(s && i.className) || ''}`
                        )
                        .add(this.group)).isArea = !0)),
                  this.chart.styledMode ||
                    ((r.fill = o || i.color || this.color),
                    (r['fill-opacity'] = o ? 1 : e.fillOpacity ?? 0.75),
                    a.css({
                      pointerEvents: this.stickyTracking ? 'none' : 'auto',
                    })),
                  a[n](r),
                  (a.startX = t.xMap),
                  (a.shiftUnit = e.step ? 2 : 1);
              });
            }

            getGraphPath(t) {
              let e;
              let s;
              let r;
              const o = i.prototype.getGraphPath;
              const n = this.options;
              const h = n.stacking;
              const l = this.yAxis;
              const d = [];
              const c = [];
              const p = this.index;
              const u = l.stacking.stacks[this.stackKey];
              const g = n.threshold;
              const f = Math.round(l.getThreshold(n.threshold));
              const m = a(n.connectNulls, h === 'percent');
              const x = function (i, s, r) {
                const o = t[i];
                const a = h && u[o.x].points[p];
                const n = o[`${r}Null`] || 0;
                const m = o[`${r}Cliff`] || 0;
                let x;
                let y;
                let b = !0;
                m || n
                  ? ((x = (n ? a[0] : a[1]) + m), (y = a[0] + m), (b = !!n))
                  : !h && t[s] && t[s].isNull && (x = y = g),
                  void 0 !== x &&
                    (c.push({
                      plotX: e,
                      plotY: x === null ? f : l.getThreshold(x),
                      isNull: b,
                      isCliff: !0,
                    }),
                    d.push({
                      plotX: e,
                      plotY: y === null ? f : l.getThreshold(y),
                      doCurve: !1,
                    }));
              };
              (t = t || this.points), h && (t = this.getStackPoints(t));
              for (let i = 0, o = t.length; i < o; ++i)
                h ||
                  (t[i].leftCliff =
                    t[i].rightCliff =
                    t[i].leftNull =
                    t[i].rightNull =
                      void 0),
                  (s = t[i].isNull),
                  (e = a(t[i].rectPlotX, t[i].plotX)),
                  (r = h ? a(t[i].yBottom, f) : f),
                  (s && !m) ||
                    (m || x(i, i - 1, 'left'),
                    (s && !h && m) ||
                      (c.push(t[i]), d.push({ x: i, plotX: e, plotY: r })),
                    m || x(i, i + 1, 'right'));
              const y = o.call(this, c, !0, !0);
              d.reversed = !0;
              const b = o.call(this, d, !0, !0);
              const v = b[0];
              v && v[0] === 'M' && (b[0] = ['L', v[1], v[2]]);
              const S = y.concat(b);
              S.length && S.push(['Z']);
              const k = o.call(this, c, !1, m);
              return (S.xMap = y.xMap), (this.areaPath = S), k;
            }

            getStackPoints(t) {
              const e = this;
              const i = [];
              const s = [];
              const r = this.xAxis;
              const n = this.yAxis;
              const h = n.stacking.stacks[this.stackKey];
              const l = {};
              const d = n.series;
              const c = d.length;
              const p = n.options.reversedStacks ? 1 : -1;
              const u = d.indexOf(e);
              if (((t = t || this.points), this.options.stacking)) {
                for (let e = 0; e < t.length; e++)
                  (t[e].leftNull = t[e].rightNull = void 0), (l[t[e].x] = t[e]);
                o(h, function (t, e) {
                  t.total !== null && s.push(e);
                }),
                  s.sort(function (t, e) {
                    return t - e;
                  });
                const g = d.map((t) => t.visible);
                s.forEach(function (t, o) {
                  let f = 0;
                  let m;
                  let x;
                  if (l[t] && !l[t].isNull)
                    i.push(l[t]),
                      [-1, 1].forEach(function (i) {
                        const r = i === 1 ? 'rightNull' : 'leftNull';
                        const a = h[s[o + i]];
                        let n = 0;
                        if (a) {
                          let i = u;
                          for (; i >= 0 && i < c; ) {
                            const s = d[i].index;
                            !(m = a.points[s]) &&
                              (s === e.index
                                ? (l[t][r] = !0)
                                : g[i] &&
                                  (x = h[t].points[s]) &&
                                  (n -= x[1] - x[0])),
                              (i += p);
                          }
                        }
                        l[t][i === 1 ? 'rightCliff' : 'leftCliff'] = n;
                      });
                  else {
                    let e = u;
                    for (; e >= 0 && e < c; ) {
                      const i = d[e].index;
                      if ((m = h[t].points[i])) {
                        f = m[1];
                        break;
                      }
                      e += p;
                    }
                    (f = a(f, 0)),
                      (f = n.translate(f, 0, 1, 0, 1)),
                      i.push({
                        isNull: !0,
                        plotX: r.translate(t, 0, 0, 0, 1),
                        x: t,
                        plotY: f,
                        yBottom: f,
                      });
                  }
                });
              }
              return i;
            }
          }
          return (
            (n.defaultOptions = r(i.defaultOptions, {
              threshold: 0,
              legendSymbol: 'areaMarker',
            })),
            s(n.prototype, { singleStacks: !1 }),
            t.registerSeriesType('area', n),
            n
          );
        }
      ),
      i(
        e,
        'Series/Spline/SplineSeries.js',
        [e['Core/Series/SeriesRegistry.js'], e['Core/Utilities.js']],
        function (t, e) {
          const { line: i } = t.seriesTypes;
          const { merge: s, pick: r } = e;
          class o extends i {
            getPointSpline(t, e, i) {
              let s;
              let o;
              let a;
              let n;
              const h = e.plotX || 0;
              const l = e.plotY || 0;
              const d = t[i - 1];
              const c = t[i + 1];
              function p(t) {
                return t && !t.isNull && !1 !== t.doCurve && !e.isCliff;
              }
              if (p(d) && p(c)) {
                const t = d.plotX || 0;
                const i = d.plotY || 0;
                const r = c.plotX || 0;
                const p = c.plotY || 0;
                let u = 0;
                (s = (1.5 * h + t) / 2.5),
                  (o = (1.5 * l + i) / 2.5),
                  (a = (1.5 * h + r) / 2.5),
                  (n = (1.5 * l + p) / 2.5),
                  a !== s && (u = ((n - o) * (a - h)) / (a - s) + l - n),
                  (o += u),
                  (n += u),
                  o > i && o > l
                    ? ((o = Math.max(i, l)), (n = 2 * l - o))
                    : o < i && o < l && ((o = Math.min(i, l)), (n = 2 * l - o)),
                  n > p && n > l
                    ? ((n = Math.max(p, l)), (o = 2 * l - n))
                    : n < p && n < l && ((n = Math.min(p, l)), (o = 2 * l - n)),
                  (e.rightContX = a),
                  (e.rightContY = n),
                  (e.controlPoints = { low: [s, o], high: [a, n] });
              }
              const u = [
                'C',
                r(d.rightContX, d.plotX, 0),
                r(d.rightContY, d.plotY, 0),
                r(s, h, 0),
                r(o, l, 0),
                h,
                l,
              ];
              return (d.rightContX = d.rightContY = void 0), u;
            }
          }
          return (
            (o.defaultOptions = s(i.defaultOptions)),
            t.registerSeriesType('spline', o),
            o
          );
        }
      ),
      i(
        e,
        'Series/AreaSpline/AreaSplineSeries.js',
        [
          e['Series/Spline/SplineSeries.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const {
            area: s,
            area: { prototype: r },
          } = e.seriesTypes;
          const { extend: o, merge: a } = i;
          class n extends t {}
          return (
            (n.defaultOptions = a(t.defaultOptions, s.defaultOptions)),
            o(n.prototype, {
              getGraphPath: r.getGraphPath,
              getStackPoints: r.getStackPoints,
              drawGraph: r.drawGraph,
            }),
            e.registerSeriesType('areaspline', n),
            n
          );
        }
      ),
      i(e, 'Series/Column/ColumnSeriesDefaults.js', [], function () {
        return {
          borderRadius: 3,
          centerInCategory: !1,
          groupPadding: 0.2,
          marker: null,
          pointPadding: 0.1,
          minPointLength: 0,
          cropThreshold: 50,
          pointRange: null,
          states: {
            hover: { halo: !1, brightness: 0.1 },
            select: { color: '#cccccc', borderColor: '#000000' },
          },
          dataLabels: { align: void 0, verticalAlign: void 0, y: void 0 },
          startFromThreshold: !0,
          stickyTracking: !1,
          tooltip: { distance: 6 },
          threshold: 0,
          borderColor: '#ffffff',
        };
      }),
      i(
        e,
        'Series/Column/ColumnSeries.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Color/Color.js'],
          e['Series/Column/ColumnSeriesDefaults.js'],
          e['Core/Globals.js'],
          e['Core/Series/Series.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o, a) {
          const { animObject: n } = t;
          const { parse: h } = e;
          const { noop: l } = s;
          const {
            clamp: d,
            defined: c,
            extend: p,
            fireEvent: u,
            isArray: g,
            isNumber: f,
            merge: m,
            pick: x,
            objectEach: y,
          } = a;
          class b extends r {
            animate(t) {
              let e;
              let i;
              const s = this;
              const r = this.yAxis;
              const o = r.pos;
              const a = s.options;
              const h = this.chart.inverted;
              const l = {};
              const c = h ? 'translateX' : 'translateY';
              t
                ? ((l.scaleY = 0.001),
                  (i = d(r.toPixels(a.threshold), o, o + r.len)),
                  h ? (l.translateX = i - r.len) : (l.translateY = i),
                  s.clipBox && s.setClip(),
                  s.group.attr(l))
                : ((e = Number(s.group.attr(c))),
                  s.group.animate(
                    { scaleY: 1 },
                    p(n(s.options.animation), {
                      step(t, i) {
                        s.group &&
                          ((l[c] = e + i.pos * (o - e)), s.group.attr(l));
                      },
                    })
                  ));
            }

            init(t, e) {
              super.init.apply(this, arguments);
              const i = this;
              (t = i.chart).hasRendered &&
                t.series.forEach(function (t) {
                  t.type === i.type && (t.isDirty = !0);
                });
            }

            getColumnMetrics() {
              const t = this;
              const e = t.options;
              const i = t.xAxis;
              const s = t.yAxis;
              const r = i.options.reversedStacks;
              const o = (i.reversed && !r) || (!i.reversed && r);
              const a = {};
              let n;
              let h = 0;
              !1 === e.grouping
                ? (h = 1)
                : t.chart.series.forEach(function (e) {
                    let i;
                    const r = e.yAxis;
                    const o = e.options;
                    e.type === t.type &&
                      e.reserveSpace() &&
                      s.len === r.len &&
                      s.pos === r.pos &&
                      (o.stacking && o.stacking !== 'group'
                        ? (void 0 === a[(n = e.stackKey)] && (a[n] = h++),
                          (i = a[n]))
                        : !1 !== o.grouping && (i = h++),
                      (e.columnIndex = i));
                  });
              const l = Math.min(
                Math.abs(i.transA) *
                  ((!i.brokenAxis?.hasBreaks && i.ordinal?.slope) ||
                    e.pointRange ||
                    i.closestPointRange ||
                    i.tickInterval ||
                    1),
                i.len
              );
              const d = l * e.groupPadding;
              const c = (l - 2 * d) / (h || 1);
              const p = Math.min(
                e.maxPointWidth || i.len,
                x(e.pointWidth, c * (1 - 2 * e.pointPadding))
              );
              const u = (t.columnIndex || 0) + (o ? 1 : 0);
              return (
                (t.columnMetrics = {
                  width: p,
                  offset: (c - p) / 2 + (d + u * c - l / 2) * (o ? -1 : 1),
                  paddedWidth: c,
                  columnCount: h,
                }),
                t.columnMetrics
              );
            }

            crispCol(t, e, i, s) {
              const r = this.borderWidth;
              const o = -(r % 2 ? 0.5 : 0);
              const a = r % 2 ? 0.5 : 1;
              this.options.crisp &&
                (i = Math.round(t + i) + o - (t = Math.round(t) + o));
              const n = Math.round(e + s) + a;
              const h = Math.abs(e) <= 0.5 && n > 0.5;
              return (
                (s = n - (e = Math.round(e) + a)),
                h && s && ((e -= 1), (s += 1)),
                { x: t, y: e, width: i, height: s }
              );
            }

            adjustForMissingColumns(t, e, i, s) {
              if (!i.isNull && s.columnCount > 1) {
                const r = this.xAxis.series
                  .filter((t) => t.visible)
                  .map((t) => t.index);
                let o = 0;
                let a = 0;
                y(this.xAxis.stacking?.stacks, (t) => {
                  if (typeof i.x === 'number') {
                    const e = t[i.x.toString()];
                    if (e && g(e.points[this.index])) {
                      const t = Object.keys(e.points)
                        .filter(
                          (t) =>
                            !t.match(',') &&
                            e.points[t] &&
                            e.points[t].length > 1
                        )
                        .map(parseFloat)
                        .filter((t) => r.indexOf(t) !== -1)
                        .sort((t, e) => e - t);
                      (o = t.indexOf(this.index)), (a = t.length);
                    }
                  }
                }),
                  (o = this.xAxis.reversed ? a - 1 - o : o);
                const n = (a - 1) * s.paddedWidth + e;
                t = (i.plotX || 0) + n / 2 - e - o * s.paddedWidth;
              }
              return t;
            }

            translate() {
              const t = this;
              const e = t.chart;
              const i = t.options;
              const s = (t.dense = t.closestPointRange * t.xAxis.transA < 2);
              const o = (t.borderWidth = x(i.borderWidth, s ? 0 : 1));
              const a = t.xAxis;
              const n = t.yAxis;
              const h = i.threshold;
              const l = x(i.minPointLength, 5);
              const p = t.getColumnMetrics();
              const g = p.width;
              const m = (t.pointXOffset = p.offset);
              const y = t.dataMin;
              const b = t.dataMax;
              let v = (t.barW = Math.max(g, 1 + 2 * o));
              let S = (t.translatedThreshold = n.getThreshold(h));
              e.inverted && (S -= 0.5),
                i.pointPadding && (v = Math.ceil(v)),
                r.prototype.translate.apply(t),
                t.points.forEach(function (s) {
                  const r = x(s.yBottom, S);
                  const o = 999 + Math.abs(r);
                  const u = s.plotX || 0;
                  const k = d(s.plotY, -o, n.len + o);
                  let C;
                  let M = Math.min(k, r);
                  let w = Math.max(k, r) - M;
                  let T = g;
                  let A = u + m;
                  let P = v;
                  l &&
                    Math.abs(w) < l &&
                    ((w = l),
                    (C =
                      (!n.reversed && !s.negative) ||
                      (n.reversed && s.negative)),
                    f(h) &&
                      f(b) &&
                      s.y === h &&
                      b <= h &&
                      (n.min || 0) < h &&
                      (y !== b || (n.max || 0) <= h) &&
                      ((C = !C), (s.negative = !s.negative)),
                    (M = Math.abs(M - S) > l ? r - l : S - (C ? l : 0))),
                    c(s.options.pointWidth) &&
                      (A -= Math.round(
                        ((T = P = Math.ceil(s.options.pointWidth)) - g) / 2
                      )),
                    i.centerInCategory &&
                      !i.stacking &&
                      (A = t.adjustForMissingColumns(A, T, s, p)),
                    (s.barX = A),
                    (s.pointWidth = T),
                    (s.tooltipPos = e.inverted
                      ? [
                          d(
                            n.len + n.pos - e.plotLeft - k,
                            n.pos - e.plotLeft,
                            n.len + n.pos - e.plotLeft
                          ),
                          a.len + a.pos - e.plotTop - A - P / 2,
                          w,
                        ]
                      : [
                          a.left - e.plotLeft + A + P / 2,
                          d(
                            k + n.pos - e.plotTop,
                            n.pos - e.plotTop,
                            n.len + n.pos - e.plotTop
                          ),
                          w,
                        ]),
                    (s.shapeType =
                      t.pointClass.prototype.shapeType || 'roundedRect'),
                    (s.shapeArgs = t.crispCol(
                      A,
                      s.isNull ? S : M,
                      P,
                      s.isNull ? 0 : w
                    ));
                }),
                u(this, 'afterColumnTranslate');
            }

            drawGraph() {
              this.group[this.dense ? 'addClass' : 'removeClass'](
                'highcharts-dense-data'
              );
            }

            pointAttribs(t, e) {
              const i = this.options;
              const s = this.pointAttrToOptions || {};
              const r = s.stroke || 'borderColor';
              const o = s['stroke-width'] || 'borderWidth';
              let a;
              let n;
              let l;
              let d = (t && t.color) || this.color;
              let c = (t && t[r]) || i[r] || d;
              let p = (t && t.options.dashStyle) || i.dashStyle;
              let u = (t && t[o]) || i[o] || this[o] || 0;
              let g = x(t && t.opacity, i.opacity, 1);
              t &&
                this.zones.length &&
                ((n = t.getZone()),
                (d =
                  t.options.color ||
                  (n && (n.color || t.nonZonedColor)) ||
                  this.color),
                n &&
                  ((c = n.borderColor || c),
                  (p = n.dashStyle || p),
                  (u = n.borderWidth || u))),
                e &&
                  t &&
                  ((l = (a = m(
                    i.states[e],
                    (t.options.states && t.options.states[e]) || {}
                  )).brightness),
                  (d =
                    a.color ||
                    (void 0 !== l && h(d).brighten(a.brightness).get()) ||
                    d),
                  (c = a[r] || c),
                  (u = a[o] || u),
                  (p = a.dashStyle || p),
                  (g = x(a.opacity, g)));
              const f = { fill: d, stroke: c, 'stroke-width': u, opacity: g };
              return p && (f.dashstyle = p), f;
            }

            drawPoints(t = this.points) {
              let e;
              const i = this;
              const s = this.chart;
              const r = i.options;
              const o = s.renderer;
              const a = r.animationLimit || 250;
              t.forEach(function (t) {
                const n = t.plotY;
                let h = t.graphic;
                let l = !!h;
                let d = h && s.pointCount < a ? 'animate' : 'attr';
                f(n) && t.y !== null
                  ? ((e = t.shapeArgs),
                    h && t.hasNewShapeType() && (h = h.destroy()),
                    i.enabledDataSorting &&
                      (t.startXPos = i.xAxis.reversed
                        ? -((e && e.width) || 0)
                        : i.xAxis.width),
                    !h &&
                      ((t.graphic = h =
                        o[t.shapeType](e).add(t.group || i.group)),
                      h &&
                        i.enabledDataSorting &&
                        s.hasRendered &&
                        s.pointCount < a &&
                        (h.attr({ x: t.startXPos }),
                        (l = !0),
                        (d = 'animate'))),
                    h && l && h[d](m(e)),
                    s.styledMode ||
                      h[d](i.pointAttribs(t, t.selected && 'select')).shadow(
                        !1 !== t.allowShadow && r.shadow
                      ),
                    h &&
                      (h.addClass(t.getClassName(), !0),
                      h.attr({ visibility: t.visible ? 'inherit' : 'hidden' })))
                  : h && (t.graphic = h.destroy());
              });
            }

            drawTracker(t = this.points) {
              let e;
              const i = this;
              const s = i.chart;
              const r = s.pointer;
              const o = function (t) {
                const e = r?.getPointFromEvent(t);
                r &&
                  e &&
                  i.options.enableMouseTracking &&
                  ((r.isDirectTouch = !0), e.onMouseOver(t));
              };
              t.forEach(function (t) {
                (e = g(t.dataLabels)
                  ? t.dataLabels
                  : t.dataLabel
                    ? [t.dataLabel]
                    : []),
                  t.graphic && (t.graphic.element.point = t),
                  e.forEach(function (e) {
                    (e.div || e.element).point = t;
                  });
              }),
                i._hasTracking ||
                  (i.trackerGroups.forEach(function (t) {
                    i[t] &&
                      (i[t]
                        .addClass('highcharts-tracker')
                        .on('mouseover', o)
                        .on('mouseout', function (t) {
                          r?.onTrackerMouseOut(t);
                        })
                        .on('touchstart', o),
                      !s.styledMode &&
                        i.options.cursor &&
                        i[t].css({ cursor: i.options.cursor }));
                  }),
                  (i._hasTracking = !0)),
                u(this, 'afterDrawTracker');
            }

            remove() {
              const t = this;
              const e = t.chart;
              e.hasRendered &&
                e.series.forEach(function (e) {
                  e.type === t.type && (e.isDirty = !0);
                }),
                r.prototype.remove.apply(t, arguments);
            }
          }
          return (
            (b.defaultOptions = m(r.defaultOptions, i)),
            p(b.prototype, {
              directTouch: !0,
              getSymbol: l,
              negStacks: !0,
              trackerGroups: ['group', 'dataLabelsGroup'],
            }),
            o.registerSeriesType('column', b),
            b
          );
        }
      ),
      i(
        e,
        'Core/Series/DataLabel.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Templating.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          let s;
          const { getDeferredAnimation: r } = t;
          const { format: o } = e;
          const {
            defined: a,
            extend: n,
            fireEvent: h,
            isArray: l,
            isString: d,
            merge: c,
            objectEach: p,
            pick: u,
            pInt: g,
            splat: f,
          } = i;
          return (
            (function (t) {
              function e() {
                return v(this).some((t) => t?.enabled);
              }
              function i(t, e, i, s, r) {
                const o = this.chart;
                const h = this.isCartesian && o.inverted;
                const l = this.enabledDataSorting;
                const d = t.plotX;
                const p = t.plotY;
                const g = i.rotation || 0;
                const f =
                  a(d) &&
                  a(p) &&
                  o.isInsidePlot(d, Math.round(p), {
                    inverted: h,
                    paneCoordinates: !0,
                    series: this,
                  });
                const m =
                  g === 0 &&
                  u(i.overflow, l ? 'none' : 'justify') === 'justify';
                let x =
                  this.visible &&
                  !1 !== t.visible &&
                  a(d) &&
                  (t.series.forceDL ||
                    (l && !m) ||
                    f ||
                    (u(i.inside, !!this.options.stacking) &&
                      s &&
                      o.isInsidePlot(d, h ? s.x + 1 : s.y + s.height - 1, {
                        inverted: h,
                        paneCoordinates: !0,
                        series: this,
                      })));
                const y = t.pos();
                if (x && y) {
                  let b;
                  const a = e.getBBox();
                  const h = e.getBBox(void 0, 0);
                  const d = { right: 1, center: 0.5 }[i.align || 0] || 0;
                  const p =
                    { bottom: 1, middle: 0.5 }[i.verticalAlign || 0] || 0;
                  if (
                    ((s = n(
                      { x: y[0], y: Math.round(y[1]), width: 0, height: 0 },
                      s || {}
                    )),
                    n(i, { width: a.width, height: a.height }),
                    (b = s),
                    l &&
                      this.xAxis &&
                      !m &&
                      this.setDataLabelStartPos(t, e, r, f, b),
                    e.align(
                      c(i, { width: h.width, height: h.height }),
                      !1,
                      s,
                      !1
                    ),
                    (e.alignAttr.x += d * (h.width - a.width)),
                    (e.alignAttr.y += p * (h.height - a.height)),
                    e[e.placed ? 'animate' : 'attr']({
                      x: e.alignAttr.x + (a.width - h.width) / 2,
                      y: e.alignAttr.y + (a.height - h.height) / 2,
                      rotationOriginX: (e.width || 0) / 2,
                      rotationOriginY: (e.height || 0) / 2,
                    }),
                    m && s.height >= 0)
                  )
                    this.justifyDataLabel(e, i, e.alignAttr, a, s, r);
                  else if (u(i.crop, !0)) {
                    const { x: t, y: i } = e.alignAttr;
                    x =
                      o.isInsidePlot(t, i, {
                        paneCoordinates: !0,
                        series: this,
                      }) &&
                      o.isInsidePlot(t + a.width - 1, i + a.height - 1, {
                        paneCoordinates: !0,
                        series: this,
                      });
                  }
                  i.shape &&
                    !g &&
                    e[r ? 'attr' : 'animate']({ anchorX: y[0], anchorY: y[1] });
                }
                r && l && (e.placed = !1),
                  x || (l && !m)
                    ? (e.show(), (e.placed = !0))
                    : (e.hide(), (e.placed = !1));
              }
              function s() {
                return this.plotGroup(
                  'dataLabelsGroup',
                  'data-labels',
                  this.hasRendered ? 'inherit' : 'hidden',
                  this.options.dataLabels.zIndex || 6
                );
              }
              function m(t) {
                const e = this.hasRendered || 0;
                const i = this.initDataLabelsGroup().attr({ opacity: +e });
                return (
                  !e &&
                    i &&
                    (this.visible && i.show(),
                    this.options.animation
                      ? i.animate({ opacity: 1 }, t)
                      : i.attr({ opacity: 1 })),
                  i
                );
              }
              function x(t) {
                let e;
                t = t || this.points;
                const i = this;
                const s = i.chart;
                const n = i.options;
                const l = s.renderer;
                const { backgroundColor: c, plotBackgroundColor: m } =
                  s.options.chart;
                const x = l.getContrast(
                  (d(m) && m) || (d(c) && c) || '#000000'
                );
                const y = v(i);
                const { animation: S, defer: k } = y[0];
                const C = k ? r(s, S, i) : { defer: 0, duration: 0 };
                h(this, 'drawDataLabels'),
                  i.hasDataLabels?.() &&
                    ((e = this.initDataLabels(C)),
                    t.forEach((t) => {
                      const r = t.dataLabels || [];
                      f(b(y, t.dlOptions || t.options?.dataLabels)).forEach(
                        (h, c) => {
                          const f =
                            h.enabled &&
                            (t.visible || t.dataLabelOnHidden) &&
                            (!t.isNull || t.dataLabelOnNull) &&
                            (function (t, e) {
                              const i = e.filter;
                              if (i) {
                                const e = i.operator;
                                const s = t[i.property];
                                const r = i.value;
                                return (
                                  (e === '>' && s > r) ||
                                  (e === '<' && s < r) ||
                                  (e === '>=' && s >= r) ||
                                  (e === '<=' && s <= r) ||
                                  (e === '==' && s == r) ||
                                  (e === '===' && s === r) ||
                                  (e === '!=' && s != r) ||
                                  (e === '!==' && s !== r)
                                );
                              }
                              return !0;
                            })(t, h);
                          const {
                            backgroundColor: m,
                            borderColor: y,
                            distance: b,
                            style: v = {},
                          } = h;
                          let S;
                          let k;
                          let C;
                          let M;
                          let w = {};
                          let T = r[c];
                          let A = !T;
                          let P;
                          if (
                            (f &&
                              ((k = u(h[`${t.formatPrefix}Format`], h.format)),
                              (S = t.getLabelConfig()),
                              (C = a(k)
                                ? o(k, S, s)
                                : (
                                    h[`${t.formatPrefix}Formatter`] ||
                                    h.formatter
                                  ).call(S, h)),
                              (M = h.rotation),
                              !s.styledMode &&
                                ((v.color = u(
                                  h.color,
                                  v.color,
                                  d(i.color) ? i.color : void 0,
                                  '#000000'
                                )),
                                v.color === 'contrast'
                                  ? (m !== 'none' && (P = m),
                                    (t.contrastColor = l.getContrast(
                                      (P !== 'auto' && P) || t.color || i.color
                                    )),
                                    (v.color =
                                      P ||
                                      (!a(b) && h.inside) ||
                                      g(b || 0) < 0 ||
                                      n.stacking
                                        ? t.contrastColor
                                        : x))
                                  : delete t.contrastColor,
                                n.cursor && (v.cursor = n.cursor)),
                              (w = {
                                r: h.borderRadius || 0,
                                rotation: M,
                                padding: h.padding,
                                zIndex: 1,
                              }),
                              s.styledMode ||
                                ((w.fill = m === 'auto' ? t.color : m),
                                (w.stroke = y === 'auto' ? t.color : y),
                                (w['stroke-width'] = h.borderWidth)),
                              p(w, (t, e) => {
                                void 0 === t && delete w[e];
                              })),
                            !T ||
                              (f &&
                                a(C) &&
                                !!T.div == !!h.useHTML &&
                                ((T.rotation && h.rotation) ||
                                  T.rotation === h.rotation)) ||
                              ((T = void 0), (A = !0)),
                            f &&
                              a(C) &&
                              (T
                                ? (w.text = C)
                                : (T = l.label(
                                    C,
                                    0,
                                    0,
                                    h.shape,
                                    void 0,
                                    void 0,
                                    h.useHTML,
                                    void 0,
                                    'data-label'
                                  )).addClass(
                                    ` highcharts-data-label-color-${
                                      t.colorIndex
                                    } ${
                                      h.className || ''
                                    }${h.useHTML ? ' highcharts-tracker' : ''}`
                                  ),
                              T))
                          ) {
                            (T.options = h),
                              T.attr(w),
                              s.styledMode || T.css(v).shadow(h.shadow);
                            const o =
                              h[`${t.formatPrefix}TextPath`] || h.textPath;
                            o &&
                              !h.useHTML &&
                              (T.setTextPath(
                                t.getDataLabelPath?.(T) || t.graphic,
                                o
                              ),
                              t.dataLabelPath &&
                                !o.enabled &&
                                (t.dataLabelPath = t.dataLabelPath.destroy())),
                              T.added || T.add(e),
                              i.alignDataLabel(t, T, h, void 0, A),
                              (T.isActive = !0),
                              r[c] && r[c] !== T && r[c].destroy(),
                              (r[c] = T);
                          }
                        }
                      );
                      let h = r.length;
                      for (; h--; )
                        r[h] && r[h].isActive
                          ? (r[h].isActive = !1)
                          : (r[h]?.destroy(), r.splice(h, 1));
                      (t.dataLabel = r[0]), (t.dataLabels = r);
                    })),
                  h(this, 'afterDrawDataLabels');
              }
              function y(t, e, i, s, r, o) {
                const a = this.chart;
                const n = e.align;
                const h = e.verticalAlign;
                const l = t.box ? 0 : t.padding || 0;
                let { x: d = 0, y: c = 0 } = e;
                let p;
                let u;
                return (
                  (p = (i.x || 0) + l) < 0 &&
                    (n === 'right' && d >= 0
                      ? ((e.align = 'left'), (e.inside = !0))
                      : (d -= p),
                    (u = !0)),
                  (p = (i.x || 0) + s.width - l) > a.plotWidth &&
                    (n === 'left' && d <= 0
                      ? ((e.align = 'right'), (e.inside = !0))
                      : (d += a.plotWidth - p),
                    (u = !0)),
                  (p = i.y + l) < 0 &&
                    (h === 'bottom' && c >= 0
                      ? ((e.verticalAlign = 'top'), (e.inside = !0))
                      : (c -= p),
                    (u = !0)),
                  (p = (i.y || 0) + s.height - l) > a.plotHeight &&
                    (h === 'top' && c <= 0
                      ? ((e.verticalAlign = 'bottom'), (e.inside = !0))
                      : (c += a.plotHeight - p),
                    (u = !0)),
                  u &&
                    ((e.x = d),
                    (e.y = c),
                    (t.placed = !o),
                    t.align(e, void 0, r)),
                  u
                );
              }
              function b(t, e) {
                let i = [];
                let s;
                if (l(t) && !l(e))
                  i = t.map(function (t) {
                    return c(t, e);
                  });
                else if (l(e) && !l(t))
                  i = e.map(function (e) {
                    return c(t, e);
                  });
                else if (l(t) || l(e)) {
                  if (l(t) && l(e))
                    for (s = Math.max(t.length, e.length); s--; )
                      i[s] = c(t[s], e[s]);
                } else i = c(t, e);
                return i;
              }
              function v(t) {
                const e = t.chart.options.plotOptions;
                return f(
                  b(
                    b(e?.series?.dataLabels, e?.[t.type]?.dataLabels),
                    t.options.dataLabels
                  )
                );
              }
              function S(t, e, i, s, r) {
                const o = this.chart;
                const a = o.inverted;
                const n = this.xAxis;
                const h = n.reversed;
                const l = ((a ? e.height : e.width) || 0) / 2;
                const d = t.pointWidth;
                const c = d ? d / 2 : 0;
                (e.startXPos = a ? r.x : h ? -l - c : n.width - l + c),
                  (e.startYPos = a
                    ? h
                      ? this.yAxis.height - l + c
                      : -l - c
                    : r.y),
                  s
                    ? e.visibility === 'hidden' &&
                      (e.show(), e.attr({ opacity: 0 }).animate({ opacity: 1 }))
                    : e
                        .attr({ opacity: 1 })
                        .animate({ opacity: 0 }, void 0, e.hide),
                  o.hasRendered &&
                    (i && e.attr({ x: e.startXPos, y: e.startYPos }),
                    (e.placed = !0));
              }
              t.compose = function (t) {
                const r = t.prototype;
                r.initDataLabels ||
                  ((r.initDataLabels = m),
                  (r.initDataLabelsGroup = s),
                  (r.alignDataLabel = i),
                  (r.drawDataLabels = x),
                  (r.justifyDataLabel = y),
                  (r.setDataLabelStartPos = S),
                  (r.hasDataLabels = e));
              };
            })(s || (s = {})),
            s
          );
        }
      ),
      i(
        e,
        'Series/Column/ColumnDataLabel.js',
        [
          e['Core/Series/DataLabel.js'],
          e['Core/Globals.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s) {
          let r;
          const { composed: o } = e;
          const { series: a } = i;
          const { merge: n, pick: h, pushUnique: l } = s;
          return (
            (function (e) {
              function i(t, e, i, s, r) {
                const o = this.chart.inverted;
                const l = t.series;
                const d = (l.xAxis ? l.xAxis.len : this.chart.plotSizeX) || 0;
                const c = (l.yAxis ? l.yAxis.len : this.chart.plotSizeY) || 0;
                const p = t.dlBox || t.shapeArgs;
                const u = h(t.below, t.plotY > h(this.translatedThreshold, c));
                const g = h(i.inside, !!this.options.stacking);
                if (p) {
                  if (
                    ((s = n(p)), !(i.overflow === 'allow' && !1 === i.crop))
                  ) {
                    s.y < 0 && ((s.height += s.y), (s.y = 0));
                    const t = s.y + s.height - c;
                    t > 0 && t < s.height && (s.height -= t);
                  }
                  o &&
                    (s = {
                      x: c - s.y - s.height,
                      y: d - s.x - s.width,
                      width: s.height,
                      height: s.width,
                    }),
                    g ||
                      (o
                        ? ((s.x += u ? 0 : s.width), (s.width = 0))
                        : ((s.y += u ? s.height : 0), (s.height = 0)));
                }
                (i.align = h(
                  i.align,
                  !o || g ? 'center' : u ? 'right' : 'left'
                )),
                  (i.verticalAlign = h(
                    i.verticalAlign,
                    o || g ? 'middle' : u ? 'top' : 'bottom'
                  )),
                  a.prototype.alignDataLabel.call(this, t, e, i, s, r),
                  i.inside &&
                    t.contrastColor &&
                    e.css({ color: t.contrastColor });
              }
              e.compose = function (e) {
                t.compose(a),
                  l(o, 'ColumnDataLabel') && (e.prototype.alignDataLabel = i);
              };
            })(r || (r = {})),
            r
          );
        }
      ),
      i(
        e,
        'Series/Bar/BarSeries.js',
        [
          e['Series/Column/ColumnSeries.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { extend: s, merge: r } = i;
          class o extends t {}
          return (
            (o.defaultOptions = r(t.defaultOptions, {})),
            s(o.prototype, { inverted: !0 }),
            e.registerSeriesType('bar', o),
            o
          );
        }
      ),
      i(e, 'Series/Scatter/ScatterSeriesDefaults.js', [], function () {
        return {
          lineWidth: 0,
          findNearestPointBy: 'xy',
          jitter: { x: 0, y: 0 },
          marker: { enabled: !0 },
          tooltip: {
            headerFormat:
              '<span style="color:{point.color}">●</span> <span style="font-size: 0.8em"> {series.name}</span><br/>',
            pointFormat: 'x: <b>{point.x}</b><br/>y: <b>{point.y}</b><br/>',
          },
        };
      }),
      i(
        e,
        'Series/Scatter/ScatterSeries.js',
        [
          e['Series/Scatter/ScatterSeriesDefaults.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { column: s, line: r } = e.seriesTypes;
          const { addEvent: o, extend: a, merge: n } = i;
          class h extends r {
            applyJitter() {
              const t = this;
              const e = this.options.jitter;
              const i = this.points.length;
              e &&
                this.points.forEach(function (s, r) {
                  ['x', 'y'].forEach(function (o, a) {
                    if (e[o] && !s.isNull) {
                      const n = `plot${o.toUpperCase()}`;
                      const h = t[`${o}Axis`];
                      const l = e[o] * h.transA;
                      if (h && !h.logarithmic) {
                        const t = Math.max(0, (s[n] || 0) - l);
                        const e = Math.min(h.len, (s[n] || 0) + l);
                        (s[n] =
                          t +
                          (e - t) *
                            (function (t) {
                              const e = 1e4 * Math.sin(t);
                              return e - Math.floor(e);
                            })(r + a * i)),
                          o === 'x' && (s.clientX = s.plotX);
                      }
                    }
                  });
                });
            }

            drawGraph() {
              this.options.lineWidth
                ? super.drawGraph()
                : this.graph && (this.graph = this.graph.destroy());
            }
          }
          return (
            (h.defaultOptions = n(r.defaultOptions, t)),
            a(h.prototype, {
              drawTracker: s.prototype.drawTracker,
              sorted: !1,
              requireSorting: !1,
              noSharedTooltip: !0,
              trackerGroups: ['group', 'markerGroup', 'dataLabelsGroup'],
            }),
            o(h, 'afterTranslate', function () {
              this.applyJitter();
            }),
            e.registerSeriesType('scatter', h),
            h
          );
        }
      ),
      i(
        e,
        'Series/CenteredUtilities.js',
        [
          e['Core/Globals.js'],
          e['Core/Series/Series.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          let s;
          let r;
          const { deg2rad: o } = t;
          const { fireEvent: a, isNumber: n, pick: h, relativeLength: l } = i;
          return (
            ((r = s || (s = {})).getCenter = function () {
              const t = this.options;
              const i = this.chart;
              const s = 2 * (t.slicedOffset || 0);
              const r = i.plotWidth - 2 * s;
              const o = i.plotHeight - 2 * s;
              const d = t.center;
              const c = Math.min(r, o);
              const p = t.thickness;
              let u;
              let g = t.size;
              let f = t.innerSize || 0;
              let m;
              let x;
              typeof g === 'string' && (g = parseFloat(g)),
                typeof f === 'string' && (f = parseFloat(f));
              const y = [
                h(d[0], '50%'),
                h(d[1], '50%'),
                h(g && g < 0 ? void 0 : t.size, '100%'),
                h(f && f < 0 ? void 0 : t.innerSize || 0, '0%'),
              ];
              for (
                !i.angular || this instanceof e || (y[3] = 0), m = 0;
                m < 4;
                ++m
              )
                (x = y[m]),
                  (u = m < 2 || (m === 2 && /%$/.test(x))),
                  (y[m] = l(x, [r, o, c, y[2]][m]) + (u ? s : 0));
              return (
                y[3] > y[2] && (y[3] = y[2]),
                n(p) && 2 * p < y[2] && p > 0 && (y[3] = y[2] - 2 * p),
                a(this, 'afterGetCenter', { positions: y }),
                y
              );
            }),
            (r.getStartAndEndRadians = function (t, e) {
              const i = n(t) ? t : 0;
              const s = n(e) && e > i && e - i < 360 ? e : i + 360;
              return { start: o * (i + -90), end: o * (s + -90) };
            }),
            s
          );
        }
      ),
      i(
        e,
        'Series/Pie/PiePoint.js',
        [
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Series/Point.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i) {
          const { setAnimation: s } = t;
          const {
            addEvent: r,
            defined: o,
            extend: a,
            isNumber: n,
            pick: h,
            relativeLength: l,
          } = i;
          class d extends e {
            getConnectorPath(t) {
              const e = t.dataLabelPosition;
              const i = t.options || {};
              const s = i.connectorShape;
              const r = this.connectorShapes[s] || s;
              return (
                (e &&
                  r.call(
                    this,
                    { ...e.computed, alignment: e.alignment },
                    e.connectorPosition,
                    i
                  )) ||
                []
              );
            }

            getTranslate() {
              return (
                (this.sliced && this.slicedTranslation) || {
                  translateX: 0,
                  translateY: 0,
                }
              );
            }

            haloPath(t) {
              const e = this.shapeArgs;
              return this.sliced || !this.visible
                ? []
                : this.series.chart.renderer.symbols.arc(
                    e.x,
                    e.y,
                    e.r + t,
                    e.r + t,
                    {
                      innerR: e.r - 1,
                      start: e.start,
                      end: e.end,
                      borderRadius: e.borderRadius,
                    }
                  );
            }

            constructor(t, e, i) {
              super(t, e, i),
                (this.half = 0),
                this.name ?? (this.name = 'Slice');
              const s = (t) => {
                this.slice(t.type === 'select');
              };
              r(this, 'select', s), r(this, 'unselect', s);
            }

            isValid() {
              return n(this.y) && this.y >= 0;
            }

            setVisible(t, e = !0) {
              t !== this.visible &&
                this.update({ visible: t ?? !this.visible }, e, void 0, !1);
            }

            slice(t, e, i) {
              const r = this.series;
              s(i, r.chart),
                (e = h(e, !0)),
                (this.sliced =
                  this.options.sliced =
                  t =
                    o(t) ? t : !this.sliced),
                (r.options.data[r.data.indexOf(this)] = this.options),
                this.graphic && this.graphic.animate(this.getTranslate());
            }
          }
          return (
            a(d.prototype, {
              connectorShapes: {
                fixedOffset(t, e, i) {
                  const s = e.breakAt;
                  const r = e.touchingSliceAt;
                  const o = i.softConnector
                    ? [
                        'C',
                        t.x + (t.alignment === 'left' ? -5 : 5),
                        t.y,
                        2 * s.x - r.x,
                        2 * s.y - r.y,
                        s.x,
                        s.y,
                      ]
                    : ['L', s.x, s.y];
                  return [['M', t.x, t.y], o, ['L', r.x, r.y]];
                },
                straight(t, e) {
                  const i = e.touchingSliceAt;
                  return [
                    ['M', t.x, t.y],
                    ['L', i.x, i.y],
                  ];
                },
                crookedLine(t, e, i) {
                  const { breakAt: s, touchingSliceAt: r } = e;
                  const { series: o } = this;
                  const [a, n, h] = o.center;
                  const d = h / 2;
                  const { plotLeft: c, plotWidth: p } = o.chart;
                  const u = t.alignment === 'left';
                  const { x: g, y: f } = t;
                  let m = s.x;
                  if (i.crookDistance) {
                    const t = l(i.crookDistance, 1);
                    m = u ? a + d + (p + c - a - d) * (1 - t) : c + (a - d) * t;
                  } else
                    m = a + (n - f) * Math.tan((this.angle || 0) - Math.PI / 2);
                  const x = [['M', g, f]];
                  return (
                    (u ? m <= g && m >= s.x : m >= g && m <= s.x) &&
                      x.push(['L', m, f]),
                    x.push(['L', s.x, s.y], ['L', r.x, r.y]),
                    x
                  );
                },
              },
            }),
            d
          );
        }
      ),
      i(e, 'Series/Pie/PieSeriesDefaults.js', [], function () {
        return {
          borderRadius: 3,
          center: [null, null],
          clip: !1,
          colorByPoint: !0,
          dataLabels: {
            connectorPadding: 5,
            connectorShape: 'crookedLine',
            crookDistance: void 0,
            distance: 30,
            enabled: !0,
            formatter() {
              return this.point.isNull ? void 0 : this.point.name;
            },
            softConnector: !0,
            x: 0,
          },
          fillColor: void 0,
          ignoreHiddenPoint: !0,
          inactiveOtherPoints: !0,
          legendType: 'point',
          marker: null,
          size: null,
          showInLegend: !1,
          slicedOffset: 10,
          stickyTracking: !1,
          tooltip: { followPointer: !0 },
          borderColor: '#ffffff',
          borderWidth: 1,
          lineWidth: void 0,
          states: { hover: { brightness: 0.1 } },
        };
      }),
      i(
        e,
        'Series/Pie/PieSeries.js',
        [
          e['Series/CenteredUtilities.js'],
          e['Series/Column/ColumnSeries.js'],
          e['Core/Globals.js'],
          e['Series/Pie/PiePoint.js'],
          e['Series/Pie/PieSeriesDefaults.js'],
          e['Core/Series/Series.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Renderer/SVG/Symbols.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r, o, a, n, h) {
          const { getStartAndEndRadians: l } = t;
          const { noop: d } = i;
          const { clamp: c, extend: p, fireEvent: u, merge: g, pick: f } = h;
          class m extends o {
            animate(t) {
              const e = this;
              const i = e.points;
              const s = e.startAngleRad;
              t ||
                i.forEach(function (t) {
                  const i = t.graphic;
                  const r = t.shapeArgs;
                  i &&
                    r &&
                    (i.attr({
                      r: f(t.startR, e.center && e.center[3] / 2),
                      start: s,
                      end: s,
                    }),
                    i.animate(
                      { r: r.r, start: r.start, end: r.end },
                      e.options.animation
                    ));
                });
            }

            drawEmpty() {
              let t;
              let e;
              const i = this.startAngleRad;
              const s = this.endAngleRad;
              const r = this.options;
              this.total === 0 && this.center
                ? ((t = this.center[0]),
                  (e = this.center[1]),
                  this.graph ||
                    (this.graph = this.chart.renderer
                      .arc(t, e, this.center[1] / 2, 0, i, s)
                      .addClass('highcharts-empty-series')
                      .add(this.group)),
                  this.graph.attr({
                    d: n.arc(t, e, this.center[2] / 2, 0, {
                      start: i,
                      end: s,
                      innerR: this.center[3] / 2,
                    }),
                  }),
                  this.chart.styledMode ||
                    this.graph.attr({
                      'stroke-width': r.borderWidth,
                      fill: r.fillColor || 'none',
                      stroke: r.color || '#cccccc',
                    }))
                : this.graph && (this.graph = this.graph.destroy());
            }

            drawPoints() {
              const t = this.chart.renderer;
              this.points.forEach(function (e) {
                e.graphic &&
                  e.hasNewShapeType() &&
                  (e.graphic = e.graphic.destroy()),
                  e.graphic ||
                    ((e.graphic = t[e.shapeType](e.shapeArgs).add(
                      e.series.group
                    )),
                    (e.delayedRendering = !0));
              });
            }

            generatePoints() {
              super.generatePoints(), this.updateTotals();
            }

            getX(t, e, i, s) {
              const r = this.center;
              const o = this.radii ? this.radii[i.index] || 0 : r[2] / 2;
              const a = s.dataLabelPosition;
              const n = a?.distance || 0;
              const h = Math.asin(c((t - r[1]) / (o + n), -1, 1));
              return (
                r[0] +
                Math.cos(h) * (o + n) * (e ? -1 : 1) +
                (n > 0 ? (e ? -1 : 1) * (s.padding || 0) : 0)
              );
            }

            hasData() {
              return !!this.processedXData.length;
            }

            redrawPoints() {
              let t;
              let e;
              let i;
              let s;
              const r = this;
              const o = r.chart;
              this.drawEmpty(),
                r.group && !o.styledMode && r.group.shadow(r.options.shadow),
                r.points.forEach(function (a) {
                  const n = {};
                  (e = a.graphic),
                    !a.isNull && e
                      ? ((s = a.shapeArgs),
                        (t = a.getTranslate()),
                        o.styledMode ||
                          (i = r.pointAttribs(a, a.selected && 'select')),
                        a.delayedRendering
                          ? (e.setRadialReference(r.center).attr(s).attr(t),
                            o.styledMode ||
                              e.attr(i).attr({ 'stroke-linejoin': 'round' }),
                            (a.delayedRendering = !1))
                          : (e.setRadialReference(r.center),
                            o.styledMode || g(!0, n, i),
                            g(!0, n, s, t),
                            e.animate(n)),
                        e.attr({
                          visibility: a.visible ? 'inherit' : 'hidden',
                        }),
                        e.addClass(a.getClassName(), !0))
                      : e && (a.graphic = e.destroy());
                });
            }

            sortByAngle(t, e) {
              t.sort(function (t, i) {
                return void 0 !== t.angle && (i.angle - t.angle) * e;
              });
            }

            translate(t) {
              u(this, 'translate'), this.generatePoints();
              const e = this.options;
              const i = e.slicedOffset;
              const s = l(e.startAngle, e.endAngle);
              const r = (this.startAngleRad = s.start);
              const o = (this.endAngleRad = s.end) - r;
              const a = this.points;
              const n = e.ignoreHiddenPoint;
              const h = a.length;
              let d;
              let c;
              let p;
              let g;
              let f;
              let m;
              let x;
              let y = 0;
              for (
                t || (this.center = t = this.getCenter()), m = 0;
                m < h;
                m++
              ) {
                (x = a[m]),
                  (d = r + y * o),
                  x.isValid() && (!n || x.visible) && (y += x.percentage / 100),
                  (c = r + y * o);
                const e = {
                  x: t[0],
                  y: t[1],
                  r: t[2] / 2,
                  innerR: t[3] / 2,
                  start: Math.round(1e3 * d) / 1e3,
                  end: Math.round(1e3 * c) / 1e3,
                };
                (x.shapeType = 'arc'),
                  (x.shapeArgs = e),
                  (p = (c + d) / 2) > 1.5 * Math.PI
                    ? (p -= 2 * Math.PI)
                    : p < -Math.PI / 2 && (p += 2 * Math.PI),
                  (x.slicedTranslation = {
                    translateX: Math.round(Math.cos(p) * i),
                    translateY: Math.round(Math.sin(p) * i),
                  }),
                  (g = (Math.cos(p) * t[2]) / 2),
                  (f = (Math.sin(p) * t[2]) / 2),
                  (x.tooltipPos = [t[0] + 0.7 * g, t[1] + 0.7 * f]),
                  (x.half = p < -Math.PI / 2 || p > Math.PI / 2 ? 1 : 0),
                  (x.angle = p);
              }
              u(this, 'afterTranslate');
            }

            updateTotals() {
              const t = this.points;
              const e = t.length;
              const i = this.options.ignoreHiddenPoint;
              let s;
              let r;
              let o = 0;
              for (s = 0; s < e; s++)
                (r = t[s]).isValid() && (!i || r.visible) && (o += r.y);
              for (s = 0, this.total = o; s < e; s++)
                ((r = t[s]).percentage =
                  o > 0 && (r.visible || !i) ? (r.y / o) * 100 : 0),
                  (r.total = o);
            }
          }
          return (
            (m.defaultOptions = g(o.defaultOptions, r)),
            p(m.prototype, {
              axisTypes: [],
              directTouch: !0,
              drawGraph: void 0,
              drawTracker: e.prototype.drawTracker,
              getCenter: t.getCenter,
              getSymbol: d,
              invertible: !1,
              isCartesian: !1,
              noSharedTooltip: !0,
              pointAttribs: e.prototype.pointAttribs,
              pointClass: s,
              requireSorting: !1,
              searchPoint: d,
              trackerGroups: ['group', 'dataLabelsGroup'],
            }),
            a.registerSeriesType('pie', m),
            m
          );
        }
      ),
      i(
        e,
        'Series/Pie/PieDataLabel.js',
        [
          e['Core/Series/DataLabel.js'],
          e['Core/Globals.js'],
          e['Core/Renderer/RendererUtilities.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Core/Utilities.js'],
        ],
        function (t, e, i, s, r) {
          let o;
          const { composed: a, noop: n } = e;
          const { distribute: h } = i;
          const { series: l } = s;
          const {
            arrayMax: d,
            clamp: c,
            defined: p,
            pick: u,
            pushUnique: g,
            relativeLength: f,
          } = r;
          return (
            (function (e) {
              const i = {
                radialDistributionY(t, e) {
                  return (e.dataLabelPosition?.top || 0) + t.distributeBox.pos;
                },
                radialDistributionX(t, e, i, s, r) {
                  const o = r.dataLabelPosition;
                  return t.getX(
                    i < (o?.top || 0) + 2 || i > (o?.bottom || 0) - 2 ? s : i,
                    e.half,
                    e,
                    r
                  );
                },
                justify(t, e, i, s) {
                  return (
                    s[0] +
                    (t.half ? -1 : 1) *
                      (i + (e.dataLabelPosition?.distance || 0))
                  );
                },
                alignToPlotEdges(t, e, i, s) {
                  const r = t.getBBox().width;
                  return e ? r + s : i - r - s;
                },
                alignToConnectors(t, e, i, s) {
                  let r = 0;
                  let o;
                  return (
                    t.forEach(function (t) {
                      (o = t.dataLabel.getBBox().width) > r && (r = o);
                    }),
                    e ? r + s : i - r - s
                  );
                },
              };
              function s(t, e) {
                const { center: i, options: s } = this;
                const r = i[2] / 2;
                const o = t.angle || 0;
                const a = Math.cos(o);
                const n = Math.sin(o);
                const h = i[0] + a * r;
                const l = i[1] + n * r;
                const d = Math.min(
                  (s.slicedOffset || 0) + (s.borderWidth || 0),
                  e / 5
                );
                return {
                  natural: { x: h + a * e, y: l + n * e },
                  computed: {},
                  alignment: e < 0 ? 'center' : t.half ? 'right' : 'left',
                  connectorPosition: {
                    breakAt: { x: h + a * d, y: l + n * d },
                    touchingSliceAt: { x: h, y: l },
                  },
                  distance: e,
                };
              }
              function r() {
                const t = this;
                const e = t.points;
                const i = t.chart;
                const s = i.plotWidth;
                const r = i.plotHeight;
                const o = i.plotLeft;
                const a = Math.round(i.chartWidth / 3);
                const n = t.center;
                const c = n[2] / 2;
                const g = n[1];
                const m = [[], []];
                const x = [0, 0, 0, 0];
                const y = t.dataLabelPositioners;
                let b;
                let v;
                let S;
                let k = 0;
                t.visible &&
                  t.hasDataLabels?.() &&
                  (e.forEach((t) => {
                    (t.dataLabels || []).forEach((t) => {
                      t.shortened &&
                        (t
                          .attr({ width: 'auto' })
                          .css({ width: 'auto', textOverflow: 'clip' }),
                        (t.shortened = !1));
                    });
                  }),
                  l.prototype.drawDataLabels.apply(t),
                  e.forEach((t) => {
                    (t.dataLabels || []).forEach((e, i) => {
                      const s = n[2] / 2;
                      const r = e.options;
                      const o = f(r?.distance || 0, s);
                      i === 0 && m[t.half].push(t),
                        !p(r?.style?.width) &&
                          e.getBBox().width > a &&
                          (e.css({ width: `${Math.round(0.7 * a)}px` }),
                          (e.shortened = !0)),
                        (e.dataLabelPosition = this.getDataLabelPosition(t, o)),
                        (k = Math.max(k, o));
                    });
                  }),
                  m.forEach((e, a) => {
                    const l = e.length;
                    const d = [];
                    let f;
                    let m;
                    let b = 0;
                    let C;
                    l &&
                      (t.sortByAngle(e, a - 0.5),
                      k > 0 &&
                        ((f = Math.max(0, g - c - k)),
                        (m = Math.min(g + c + k, i.plotHeight)),
                        e.forEach((t) => {
                          (t.dataLabels || []).forEach((e) => {
                            const s = e.dataLabelPosition;
                            s &&
                              s.distance > 0 &&
                              ((s.top = Math.max(0, g - c - s.distance)),
                              (s.bottom = Math.min(
                                g + c + s.distance,
                                i.plotHeight
                              )),
                              (b = e.getBBox().height || 21),
                              (t.distributeBox = {
                                target:
                                  (e.dataLabelPosition?.natural.y || 0) -
                                  s.top +
                                  b / 2,
                                size: b,
                                rank: t.y,
                              }),
                              d.push(t.distributeBox));
                          });
                        }),
                        h(d, (C = m + b - f), C / 5)),
                      e.forEach((i) => {
                        (i.dataLabels || []).forEach((h) => {
                          const l = h.options || {};
                          const g = i.distributeBox;
                          const f = h.dataLabelPosition;
                          const m = f?.natural.y || 0;
                          const b = l.connectorPadding || 0;
                          let k = 0;
                          let C = m;
                          let M = 'inherit';
                          if (f) {
                            if (
                              (d &&
                                p(g) &&
                                f.distance > 0 &&
                                (void 0 === g.pos
                                  ? (M = 'hidden')
                                  : ((S = g.size),
                                    (C = y.radialDistributionY(i, h)))),
                              l.justify)
                            )
                              k = y.justify(i, h, c, n);
                            else
                              switch (l.alignTo) {
                                case 'connectors':
                                  k = y.alignToConnectors(e, a, s, o);
                                  break;
                                case 'plotEdges':
                                  k = y.alignToPlotEdges(h, a, s, o);
                                  break;
                                default:
                                  k = y.radialDistributionX(t, i, C, m, h);
                              }
                            if (
                              ((f.attribs = {
                                visibility: M,
                                align: f.alignment,
                              }),
                              (f.posAttribs = {
                                x:
                                  k +
                                  (l.x || 0) +
                                  ({ left: b, right: -b }[f.alignment] || 0),
                                y: C + (l.y || 0) - h.getBBox().height / 2,
                              }),
                              (f.computed.x = k),
                              (f.computed.y = C),
                              u(l.crop, !0))
                            ) {
                              let t;
                              k - (v = h.getBBox().width) < b && a === 1
                                ? ((t = Math.round(v - k + b)),
                                  (x[3] = Math.max(t, x[3])))
                                : k + v > s - b &&
                                  a === 0 &&
                                  ((t = Math.round(k + v - s + b)),
                                  (x[1] = Math.max(t, x[1]))),
                                C - S / 2 < 0
                                  ? (x[0] = Math.max(
                                      Math.round(-C + S / 2),
                                      x[0]
                                    ))
                                  : C + S / 2 > r &&
                                    (x[2] = Math.max(
                                      Math.round(C + S / 2 - r),
                                      x[2]
                                    )),
                                (f.sideOverflow = t);
                            }
                          }
                        });
                      }));
                  }),
                  (d(x) === 0 || this.verifyDataLabelOverflow(x)) &&
                    (this.placeDataLabels(),
                    this.points.forEach((e) => {
                      (e.dataLabels || []).forEach((s) => {
                        const { connectorColor: r, connectorWidth: o = 1 } =
                          s.options || {};
                        const a = s.dataLabelPosition;
                        if (o) {
                          let n;
                          (b = s.connector),
                            a && a.distance > 0
                              ? ((n = !b),
                                b ||
                                  (s.connector = b =
                                    i.renderer
                                      .path()
                                      .addClass(
                                        `highcharts-data-label-connector  highcharts-color-${
                                          e.colorIndex
                                        }${e.className ? ` ${e.className}` : ''}`
                                      )
                                      .add(t.dataLabelsGroup)),
                                i.styledMode ||
                                  b.attr({
                                    'stroke-width': o,
                                    stroke: r || e.color || '#666666',
                                  }),
                                b[n ? 'attr' : 'animate']({
                                  d: e.getConnectorPath(s),
                                }),
                                b.attr({ visibility: a.attribs?.visibility }))
                              : b && (s.connector = b.destroy());
                        }
                      });
                    })));
              }
              function o() {
                this.points.forEach((t) => {
                  (t.dataLabels || []).forEach((t) => {
                    const e = t.dataLabelPosition;
                    e
                      ? (e.sideOverflow &&
                          (t.css({
                            width: `${Math.max(
                              t.getBBox().width - e.sideOverflow,
                              0
                            )}px`,
                            textOverflow:
                              (t.options?.style || {}).textOverflow ||
                              'ellipsis',
                          }),
                          (t.shortened = !0)),
                        t.attr(e.attribs),
                        t[t.moved ? 'animate' : 'attr'](e.posAttribs),
                        (t.moved = !0))
                      : t && t.attr({ y: -9999 });
                  }),
                    delete t.distributeBox;
                }, this);
              }
              function m(t) {
                const e = this.center;
                const i = this.options;
                const s = i.center;
                const r = i.minSize || 80;
                let o = r;
                let a = i.size !== null;
                return (
                  !a &&
                    (s[0] !== null
                      ? (o = Math.max(e[2] - Math.max(t[1], t[3]), r))
                      : ((o = Math.max(e[2] - t[1] - t[3], r)),
                        (e[0] += (t[3] - t[1]) / 2)),
                    s[1] !== null
                      ? (o = c(o, r, e[2] - Math.max(t[0], t[2])))
                      : ((o = c(o, r, e[2] - t[0] - t[2])),
                        (e[1] += (t[0] - t[2]) / 2)),
                    o < e[2]
                      ? ((e[2] = o),
                        (e[3] = Math.min(
                          i.thickness
                            ? Math.max(0, o - 2 * i.thickness)
                            : Math.max(0, f(i.innerSize || 0, o)),
                          o
                        )),
                        this.translate(e),
                        this.drawDataLabels && this.drawDataLabels())
                      : (a = !0)),
                  a
                );
              }
              e.compose = function (e) {
                if ((t.compose(l), g(a, 'PieDataLabel'))) {
                  const t = e.prototype;
                  (t.dataLabelPositioners = i),
                    (t.alignDataLabel = n),
                    (t.drawDataLabels = r),
                    (t.getDataLabelPosition = s),
                    (t.placeDataLabels = o),
                    (t.verifyDataLabelOverflow = m);
                }
              };
            })(o || (o = {})),
            o
          );
        }
      ),
      i(
        e,
        'Extensions/OverlappingDataLabels.js',
        [e['Core/Utilities.js']],
        function (t) {
          const { addEvent: e, fireEvent: i, objectEach: s, pick: r } = t;
          function o(t) {
            const e = t.length;
            const s = (t, e) =>
              !(
                e.x >= t.x + t.width ||
                e.x + e.width <= t.x ||
                e.y >= t.y + t.height ||
                e.y + e.height <= t.y
              );
            let r;
            let o;
            let n;
            let h;
            let l;
            let d = !1;
            for (let i = 0; i < e; i++)
              (r = t[i]) &&
                ((r.oldOpacity = r.opacity),
                (r.newOpacity = 1),
                (r.absoluteBox = (function (t) {
                  if (t && (!t.alignAttr || t.placed)) {
                    const e = t.box ? 0 : t.padding || 0;
                    const i = t.alignAttr || { x: t.attr('x'), y: t.attr('y') };
                    const s = t.getBBox();
                    return (
                      (t.width = s.width),
                      (t.height = s.height),
                      {
                        x: i.x + (t.parentGroup?.translateX || 0) + e,
                        y: i.y + (t.parentGroup?.translateY || 0) + e,
                        width: (t.width || 0) - 2 * e,
                        height: (t.height || 0) - 2 * e,
                      }
                    );
                  }
                })(r)));
            t.sort((t, e) => (e.labelrank || 0) - (t.labelrank || 0));
            for (let i = 0; i < e; ++i) {
              h = (o = t[i]) && o.absoluteBox;
              for (let r = i + 1; r < e; ++r)
                (l = (n = t[r]) && n.absoluteBox),
                  h &&
                    l &&
                    o !== n &&
                    o.newOpacity !== 0 &&
                    n.newOpacity !== 0 &&
                    o.visibility !== 'hidden' &&
                    n.visibility !== 'hidden' &&
                    s(h, l) &&
                    ((o.labelrank < n.labelrank ? o : n).newOpacity = 0);
            }
            for (const e of t) a(e, this) && (d = !0);
            d && i(this, 'afterHideAllOverlappingLabels');
          }
          function a(t, e) {
            let s;
            let r;
            let o = !1;
            return (
              t &&
                ((r = t.newOpacity),
                t.oldOpacity !== r &&
                  (t.hasClass('highcharts-data-label')
                    ? (t[r ? 'removeClass' : 'addClass'](
                        'highcharts-data-label-hidden'
                      ),
                      (s = function () {
                        e.styledMode ||
                          t.css({ pointerEvents: r ? 'auto' : 'none' });
                      }),
                      (o = !0),
                      t[t.isOld ? 'animate' : 'attr'](
                        { opacity: r },
                        void 0,
                        s
                      ),
                      i(e, 'afterHideOverlappingLabel'))
                    : t.attr({ opacity: r })),
                (t.isOld = !0)),
              o
            );
          }
          function n() {
            const t = this;
            let e = [];
            for (const i of t.labelCollectors || []) e = e.concat(i());
            for (const i of t.yAxis || [])
              i.stacking &&
                i.options.stackLabels &&
                !i.options.stackLabels.allowOverlap &&
                s(i.stacking.stacks, (t) => {
                  s(t, (t) => {
                    t.label && e.push(t.label);
                  });
                });
            for (const i of t.series || [])
              if (i.visible && i.hasDataLabels?.()) {
                const s = (i) => {
                  for (const s of i)
                    s.visible &&
                      (s.dataLabels || []).forEach((i) => {
                        const o = i.options || {};
                        (i.labelrank = r(
                          o.labelrank,
                          s.labelrank,
                          s.shapeArgs?.height
                        )),
                          o.allowOverlap ?? Number(o.distance) > 0
                            ? ((i.oldOpacity = i.opacity),
                              (i.newOpacity = 1),
                              a(i, t))
                            : e.push(i);
                      });
                };
                s(i.nodes || []), s(i.points);
              }
            this.hideOverlappingLabels(e);
          }
          return {
            compose(t) {
              const i = t.prototype;
              i.hideOverlappingLabels ||
                ((i.hideOverlappingLabels = o), e(t, 'render', n));
            },
          };
        }
      ),
      i(
        e,
        'Extensions/BorderRadius.js',
        [e['Core/Defaults.js'], e['Core/Globals.js'], e['Core/Utilities.js']],
        function (t, e, i) {
          const { defaultOptions: s } = t;
          const { noop: r } = e;
          const {
            addEvent: o,
            extend: a,
            isObject: n,
            merge: h,
            relativeLength: l,
          } = i;
          const d = { radius: 0, scope: 'stack', where: void 0 };
          let c = r;
          let p = r;
          function u(t, e, i, s, r = {}) {
            const o = c(t, e, i, s, r);
            const { innerR: a = 0, r: n = i, start: h = 0, end: d = 0 } = r;
            if (r.open || !r.borderRadius) return o;
            const p = d - h;
            const u = Math.sin(p / 2);
            const g = Math.max(
              Math.min(
                l(r.borderRadius || 0, n - a),
                (n - a) / 2,
                (n * u) / (1 + u)
              ),
              0
            );
            const f = Math.min(g, (p / Math.PI) * 2 * a);
            let m = o.length - 1;
            for (; m--; )
              !(function (t, e, i) {
                let s;
                let r;
                let o;
                const a = t[e];
                let n = t[e + 1];
                if (
                  (n[0] === 'Z' && (n = t[0]),
                  (a[0] === 'M' || a[0] === 'L') && n[0] === 'A'
                    ? ((s = a), (r = n), (o = !0))
                    : a[0] === 'A' &&
                      (n[0] === 'M' || n[0] === 'L') &&
                      ((s = n), (r = a)),
                  s && r && r.params)
                ) {
                  const a = r[1];
                  const n = r[5];
                  const h = r.params;
                  const { start: l, end: d, cx: c, cy: p } = h;
                  const u = n ? a - i : a + i;
                  const g = u ? Math.asin(i / u) : 0;
                  const f = n ? g : -g;
                  const m = Math.cos(g) * u;
                  o
                    ? ((h.start = l + f),
                      (s[1] = c + m * Math.cos(l)),
                      (s[2] = p + m * Math.sin(l)),
                      t.splice(e + 1, 0, [
                        'A',
                        i,
                        i,
                        0,
                        0,
                        1,
                        c + a * Math.cos(h.start),
                        p + a * Math.sin(h.start),
                      ]))
                    : ((h.end = d - f),
                      (r[6] = c + a * Math.cos(h.end)),
                      (r[7] = p + a * Math.sin(h.end)),
                      t.splice(e + 1, 0, [
                        'A',
                        i,
                        i,
                        0,
                        0,
                        1,
                        c + m * Math.cos(d),
                        p + m * Math.sin(d),
                      ])),
                    (r[4] = Math.abs(h.end - h.start) < Math.PI ? 0 : 1);
                }
              })(o, m, m > 1 ? f : g);
            return o;
          }
          function g() {
            if (
              this.options.borderRadius &&
              !(this.chart.is3d && this.chart.is3d())
            ) {
              const { options: t, yAxis: e } = this;
              const i = t.stacking === 'percent';
              const r = s.plotOptions?.[this.type]?.borderRadius;
              const o = f(t.borderRadius, n(r) ? r : {});
              const h = e.options.reversed;
              for (const s of this.points) {
                const { shapeArgs: r } = s;
                if (s.shapeType === 'roundedRect' && r) {
                  const { width: n = 0, height: d = 0, y: c = 0 } = r;
                  let p = c;
                  let u = d;
                  if (o.scope === 'stack' && s.stackTotal) {
                    const r = e.translate(
                      i ? 100 : s.stackTotal,
                      !1,
                      !0,
                      !1,
                      !0
                    );
                    const o = e.translate(t.threshold || 0, !1, !0, !1, !0);
                    const a = this.crispCol(
                      0,
                      Math.min(r, o),
                      0,
                      Math.abs(r - o)
                    );
                    (p = a.y), (u = a.height);
                  }
                  const g = (s.negative ? -1 : 1) * (h ? -1 : 1) == -1;
                  let f = o.where;
                  !f &&
                    this.is('waterfall') &&
                    Math.abs(
                      (s.yBottom || 0) - (this.translatedThreshold || 0)
                    ) > this.borderWidth &&
                    (f = 'all'),
                    f || (f = 'end');
                  const m =
                    Math.min(
                      l(o.radius, n),
                      n / 2,
                      f === 'all' ? d / 2 : 1 / 0
                    ) || 0;
                  f === 'end' && (g && (p -= m), (u += m)),
                    a(r, { brBoxHeight: u, brBoxY: p, r: m });
                }
              }
            }
          }
          function f(t, e) {
            return n(t) || (t = { radius: t || 0 }), h(d, e, t);
          }
          function m() {
            const t = f(this.options.borderRadius);
            for (const e of this.points) {
              const i = e.shapeArgs;
              i && (i.borderRadius = l(t.radius, (i.r || 0) - (i.innerR || 0)));
            }
          }
          function x(t, e, i, s, r = {}) {
            const o = p(t, e, i, s, r);
            const { r: a = 0, brBoxHeight: n = s, brBoxY: h = e } = r;
            const l = e - h;
            const d = h + n - (e + s);
            const c = l - a > -0.1 ? 0 : a;
            const u = d - a > -0.1 ? 0 : a;
            const g = Math.max(c && l, 0);
            const f = Math.max(u && d, 0);
            const m = [t + c, e];
            const x = [t + i - c, e];
            const y = [t + i, e + c];
            const b = [t + i, e + s - u];
            const v = [t + i - u, e + s];
            const S = [t + u, e + s];
            const k = [t, e + s - u];
            const C = [t, e + c];
            const M = (t, e) => Math.sqrt(t ** 2 - e ** 2);
            if (g) {
              const t = M(c, c - g);
              (m[0] -= t), (x[0] += t), (y[1] = C[1] = e + c - g);
            }
            if (s < c - g) {
              const r = M(c, c - g - s);
              (y[0] = b[0] = t + i - c + r),
                (v[0] = Math.min(y[0], v[0])),
                (S[0] = Math.max(b[0], S[0])),
                (k[0] = C[0] = t + c - r),
                (y[1] = C[1] = e + s);
            }
            if (f) {
              const t = M(u, u - f);
              (v[0] += t), (S[0] -= t), (b[1] = k[1] = e + s - u + f);
            }
            if (s < u - f) {
              const r = M(u, u - f - s);
              (y[0] = b[0] = t + i - u + r),
                (x[0] = Math.min(y[0], x[0])),
                (m[0] = Math.max(b[0], m[0])),
                (k[0] = C[0] = t + u - r),
                (b[1] = k[1] = e);
            }
            return (
              (o.length = 0),
              o.push(
                ['M', ...m],
                ['L', ...x],
                ['A', c, c, 0, 0, 1, ...y],
                ['L', ...b],
                ['A', u, u, 0, 0, 1, ...v],
                ['L', ...S],
                ['A', u, u, 0, 0, 1, ...k],
                ['L', ...C],
                ['A', c, c, 0, 0, 1, ...m],
                ['Z']
              ),
              o
            );
          }
          return {
            compose(t, e, i) {
              const s = t.types.pie;
              if (!e.symbolCustomAttribs.includes('borderRadius')) {
                const r = i.prototype.symbols;
                o(t, 'afterColumnTranslate', g, { order: 9 }),
                  o(s, 'afterTranslate', m),
                  e.symbolCustomAttribs.push(
                    'borderRadius',
                    'brBoxHeight',
                    'brBoxY'
                  ),
                  (c = r.arc),
                  (p = r.roundedRect),
                  (r.arc = u),
                  (r.roundedRect = x);
              }
            },
            optionsToObject: f,
          };
        }
      ),
      i(e, 'Core/Responsive.js', [e['Core/Utilities.js']], function (t) {
        let e;
        const {
          diffObjects: i,
          extend: s,
          find: r,
          merge: o,
          pick: a,
          uniqueKey: n,
        } = t;
        return (
          (function (t) {
            function e(t, e) {
              const i = t.condition;
              (
                i.callback ||
                function () {
                  return (
                    this.chartWidth <= a(i.maxWidth, Number.MAX_VALUE) &&
                    this.chartHeight <= a(i.maxHeight, Number.MAX_VALUE) &&
                    this.chartWidth >= a(i.minWidth, 0) &&
                    this.chartHeight >= a(i.minHeight, 0)
                  );
                }
              ).call(this) && e.push(t._id);
            }
            function h(t, e) {
              const s = this.options.responsive;
              const a = this.currentResponsive;
              let h = [];
              let l;
              !e &&
                s &&
                s.rules &&
                s.rules.forEach((t) => {
                  void 0 === t._id && (t._id = n()),
                    this.matchResponsiveRule(t, h);
                }, this);
              const d = o(
                ...h
                  .map((t) => r((s || {}).rules || [], (e) => e._id === t))
                  .map((t) => t && t.chartOptions)
              );
              (d.isResponsiveOptions = !0), (h = h.toString() || void 0);
              const c = a && a.ruleIds;
              h !== c &&
                (a && this.update(a.undoOptions, t, !0),
                h
                  ? (((l = i(
                      d,
                      this.options,
                      !0,
                      this.collectionsWithUpdate
                    )).isResponsiveOptions = !0),
                    (this.currentResponsive = {
                      ruleIds: h,
                      mergedOptions: d,
                      undoOptions: l,
                    }),
                    this.update(d, t, !0))
                  : (this.currentResponsive = void 0));
            }
            t.compose = function (t) {
              const i = t.prototype;
              return (
                i.matchResponsiveRule ||
                  s(i, { matchResponsiveRule: e, setResponsive: h }),
                t
              );
            };
          })(e || (e = {})),
          e
        );
      }),
      i(
        e,
        'masters/highcharts.src.js',
        [
          e['Core/Globals.js'],
          e['Core/Utilities.js'],
          e['Core/Defaults.js'],
          e['Core/Animation/Fx.js'],
          e['Core/Animation/AnimationUtilities.js'],
          e['Core/Renderer/HTML/AST.js'],
          e['Core/Templating.js'],
          e['Core/Renderer/RendererRegistry.js'],
          e['Core/Renderer/RendererUtilities.js'],
          e['Core/Renderer/SVG/SVGElement.js'],
          e['Core/Renderer/SVG/SVGRenderer.js'],
          e['Core/Renderer/HTML/HTMLElement.js'],
          e['Core/Axis/Axis.js'],
          e['Core/Axis/DateTimeAxis.js'],
          e['Core/Axis/LogarithmicAxis.js'],
          e['Core/Axis/PlotLineOrBand/PlotLineOrBand.js'],
          e['Core/Axis/Tick.js'],
          e['Core/Tooltip.js'],
          e['Core/Series/Point.js'],
          e['Core/Pointer.js'],
          e['Core/Legend/Legend.js'],
          e['Core/Legend/LegendSymbol.js'],
          e['Core/Chart/Chart.js'],
          e['Extensions/ScrollablePlotArea.js'],
          e['Core/Axis/Stacking/StackingAxis.js'],
          e['Core/Axis/Stacking/StackItem.js'],
          e['Core/Series/Series.js'],
          e['Core/Series/SeriesRegistry.js'],
          e['Series/Column/ColumnDataLabel.js'],
          e['Series/Pie/PieDataLabel.js'],
          e['Core/Series/DataLabel.js'],
          e['Extensions/OverlappingDataLabels.js'],
          e['Extensions/BorderRadius.js'],
          e['Core/Responsive.js'],
          e['Core/Color/Color.js'],
          e['Core/Time.js'],
        ],
        function (
          t,
          e,
          i,
          s,
          r,
          o,
          a,
          n,
          h,
          l,
          d,
          c,
          p,
          u,
          g,
          f,
          m,
          x,
          y,
          b,
          v,
          S,
          k,
          C,
          M,
          w,
          T,
          A,
          P,
          L,
          O,
          D,
          E,
          I,
          j,
          B
        ) {
          return (
            (t.AST = o),
            (t.Axis = p),
            (t.Chart = k),
            (t.Color = j),
            (t.DataLabel = O),
            (t.Fx = s),
            (t.HTMLElement = c),
            (t.Legend = v),
            (t.LegendSymbol = S),
            (t.OverlappingDataLabels = t.OverlappingDataLabels || D),
            (t.PlotLineOrBand = f),
            (t.Point = y),
            (t.Pointer = b),
            (t.RendererRegistry = n),
            (t.Series = T),
            (t.SeriesRegistry = A),
            (t.StackItem = w),
            (t.SVGElement = l),
            (t.SVGRenderer = d),
            (t.Templating = a),
            (t.Tick = m),
            (t.Time = B),
            (t.Tooltip = x),
            (t.animate = r.animate),
            (t.animObject = r.animObject),
            (t.chart = k.chart),
            (t.color = j.parse),
            (t.dateFormat = a.dateFormat),
            (t.defaultOptions = i.defaultOptions),
            (t.distribute = h.distribute),
            (t.format = a.format),
            (t.getDeferredAnimation = r.getDeferredAnimation),
            (t.getOptions = i.getOptions),
            (t.numberFormat = a.numberFormat),
            (t.seriesType = A.seriesType),
            (t.setAnimation = r.setAnimation),
            (t.setOptions = i.setOptions),
            (t.stop = r.stop),
            (t.time = i.defaultTime),
            (t.timers = s.timers),
            E.compose(t.Series, t.SVGElement, t.SVGRenderer),
            P.compose(t.Series.types.column),
            O.compose(t.Series),
            u.compose(t.Axis),
            c.compose(t.SVGRenderer),
            v.compose(t.Chart),
            g.compose(t.Axis),
            D.compose(t.Chart),
            L.compose(t.Series.types.pie),
            f.compose(t.Axis),
            b.compose(t.Chart),
            I.compose(t.Chart),
            C.compose(t.Axis, t.Chart, t.Series),
            M.compose(t.Axis, t.Chart, t.Series),
            x.compose(t.Pointer),
            e.extend(t, e),
            t
          );
        }
      ),
      (e['masters/highcharts.src.js']._modules = e),
      e['masters/highcharts.src.js']
    );
  })
);
/* eslint-enable */
