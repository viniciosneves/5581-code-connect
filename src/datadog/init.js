import { datadogRum } from '@datadog/browser-rum';
import { reactPlugin } from '@datadog/browser-rum-react';
import { datadogLogs } from '@datadog/browser-logs';

let isInitialized = false

export function initDatadog() {

    if (typeof window == 'undefined') {
        return
    }

    if (isInitialized) {
        return
    }

    isInitialized = true
    console.log('init')

    datadogRum.init({
        applicationId: 'bb413850-6ffd-405b-8848-80109e44d3f0',
        clientToken: 'pub1dfec8d9eaaed071bcd93cc3e671c38d',
        site: 'datadoghq.eu',
        service: 'code-connect',
        env: '0',

        // Specify a version number to identify the deployed version of your application in Datadog
        version: '1.0.0',
        sessionSampleRate: 100,
        sessionReplaySampleRate: 20,
        defaultPrivacyLevel: 'mask-user-input',
        plugins: [reactPlugin({ router: false })],
        trackUserInteractions: true,
        trackResources: true,
        trackLongTasks: true,
    });

    datadogLogs.init({
        clientToken: 'pub1dfec8d9eaaed071bcd93cc3e671c38d',
        // `site` refers to the Datadog site parameter of your organization
        // see https://docs.datadoghq.com/getting_started/site/
        site: 'datadoghq.eu',
        forwardErrorsToLogs: true,
        sessionSampleRate: 100,
        forwardConsoleLogs: 'all'
    });

    datadogRum.startSessionReplayRecording()
}