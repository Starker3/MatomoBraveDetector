(function () {
    function getBraveUserAgent() {
        var userAgent = navigator.userAgent;
        var chromeVersion = userAgent.match(/Chrome\/(\d+[.\d]*)/);

        if (!chromeVersion) {
            // Older versions of Brave on iOS, which use WebKit and don't report a Chromium version
            return userAgent + ' Brave';
        }

        // Has to be placed before the platform. Matomo reports the engine as WebKit instead of Blink
        // when "Brave" comes after "Mac OS X".
        return userAgent.replace(' (', ' Brave/' + chromeVersion[1] + ' (');
    }

    function init() {
        // navigator.brave only exists in the Brave browser
        if (!navigator.brave || typeof navigator.brave.isBrave !== 'function') {
            return;
        }

        // Brave on iOS already adds its name to the user agent, so Matomo recognises it
        if (/Brave/i.test(navigator.userAgent)) {
            return;
        }

        // Runs for every tracker when it is created, so before its first tracking request is sent
        window.Matomo.on('TrackerSetup', function (tracker) {
            var userAgentParam = 'ua=' + encodeURIComponent(getBraveUserAgent());
            var appendToTrackingUrl = tracker.appendToTrackingUrl;

            // Matomo only remembers the last value passed to appendToTrackingUrl, so keep the
            // user agent when the website calls this method as well
            tracker.appendToTrackingUrl = function (queryString) {
                appendToTrackingUrl.call(tracker, userAgentParam + (queryString ? '&' + queryString : ''));
            };
            tracker.appendToTrackingUrl('');
        });
    }

    try {
        if (typeof window.Matomo === 'object') {
            init();
        } else {
            // this file was loaded separately, before matomo.js
            window.matomoPluginAsyncInit = window.matomoPluginAsyncInit || [];
            window.matomoPluginAsyncInit.push(init);
        }
    } catch (error) {
        console.error(error);
    }
})();
