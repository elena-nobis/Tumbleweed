// Tumbleweed in Expo Go: the web app (published on GitHub Pages) in a WebView, with the real iOS tab bar
// for You, Home and Mellows underneath it. The web app hides its own tab bar when it runs in here
// (html.native-tabs) and tells this app which tab it is on, or that the tab bar should hide.
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { requestRecordingPermissionsAsync } from 'expo-audio';
import { NativeTabs } from 'expo-router/native-tabs';
import { router, usePathname } from 'expo-router';
import Constants from 'expo-constants';

// EXPO_PUBLIC_LOCAL_SITE=1 in .env.local: show the web app from this computer (served from public/site by the dev server)
const DEV_HOST = (Constants.expoConfig?.hostUri || '').split(':')[0];
const URL = __DEV__ && process.env.EXPO_PUBLIC_LOCAL_SITE === '1' && DEV_HOST
  ? `https://${DEV_HOST}/site/index.html`
  : 'https://elena-nobis.github.io/Tumbleweed/';
const BG = '#F4EBD3';
const INK = '#3A2E2B';
const TAB_BAR = 49; // height of the iOS tab bar above the home indicator

// web tab name <-> route of this app
const PATH = { you: '/you', home: '/', mellows: '/mellows' };
const TAB = { you: 'you', index: 'home', mellows: 'mellows' };
const TAB_OF_PATH = { '/you': 'you', '/': 'home', '/mellows': 'mellows' };

// runs before the page: tells it to hide its own tab bar and lets this app pick a tab in it
const BEFORE = `document.documentElement.classList.add('native-tabs'); true;`;

function Tumbleweed() {
  const insets = useSafeAreaInsets();
  const web = useRef(null);
  const pathname = usePathname();
  const [failed, setFailed] = useState(false);
  const [key, setKey] = useState(0); // changing it reloads the page
  const [tabsShown, setTabsShown] = useState(true);

  // ask for the microphone once, so bummers can be recorded inside the page
  useEffect(() => { requestRecordingPermissionsAsync().catch(() => {}); }, []);

  // Android back button: go back inside the page instead of closing the app
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      web.current?.injectJavaScript('history.back(); true;');
      return true;
    });
    return () => sub.remove();
  }, []);

  const openInPage = tab => web.current?.injectJavaScript(`window.TWTab && window.TWTab(${JSON.stringify(tab)}); true;`);
  const here = useRef(pathname); // the selected tab's route, kept current for the handlers below
  const fromPage = useRef(null); // a tab change the page asked for: not sent back to the page

  // the selected tab changed: open that tab in the page, unless the page itself asked for the change
  useEffect(() => {
    here.current = pathname;
    if (__DEV__) console.log('[tabs] selected', pathname, fromPage.current === pathname ? '(asked by the page)' : '');
    if (fromPage.current === pathname) { fromPage.current = null; return; }
    const tab = TAB_OF_PATH[pathname];
    if (tab) openInPage(tab);
  }, [pathname]);

  // the selected tab pressed again: back to the start of that tab in the page
  const onTabPress = e => {
    const tab = TAB[String(e.target || '').split('-')[0]];
    if (__DEV__) console.log('[tabs] pressed', e.target);
    if (tab && PATH[tab] === here.current) openInPage(tab);
  };

  // the page says which tab it is on (or none: then the tab bar hides)
  const onMessage = e => {
    let m; try { m = JSON.parse(e.nativeEvent.data); } catch { return; }
    if (m?.type !== 'tab') return;
    if (__DEV__) console.log('[tabs] page is on', m.tab, 'select', m.select);
    setTabsShown(!!m.tab);
    const to = PATH[m.select];
    if (to && to !== here.current) { fromPage.current = to; router.navigate(to); }
  };

  const bottom = tabsShown ? TAB_BAR + insets.bottom : insets.bottom;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <NativeTabs hidden={!tabsShown} tintColor={INK} screenListeners={{ tabPress: onTabPress }}>
        <NativeTabs.Trigger name="you">
          <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} />
          <NativeTabs.Trigger.Label>You</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Icon src={require('../assets/tabs/mellows.png')} renderingMode="template" />
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="mellows">
          <NativeTabs.Trigger.Icon sf={{ default: 'rectangle.grid.1x2', selected: 'rectangle.grid.1x2.fill' }} />
          <NativeTabs.Trigger.Label>Feed</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
      {/* the page sits above the tab screens and leaves the tab bar uncovered */}
      <View style={[styles.page, { top: insets.top, bottom }]}>
        {failed ? (
          <View style={styles.center}>
            <Text style={styles.title}>No connection</Text>
            <Text style={styles.text}>Tumbleweed needs the internet to open. Check your connection and try again.</Text>
            <Pressable style={styles.btn} onPress={() => { setFailed(false); setKey(k => k + 1); }}>
              <Text style={styles.btnText}>Try again</Text>
            </Pressable>
          </View>
        ) : (
          <WebView
            key={key}
            ref={web}
            source={{ uri: URL }}
            style={styles.web}
            originWhitelist={['https://*']}
            injectedJavaScriptBeforeContentLoaded={BEFORE}
            onMessage={onMessage}
            javaScriptEnabled
            domStorageEnabled
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={false}
            mediaCapturePermissionGrantType="grant"
            bounces={false}
            overScrollMode="never"
            textZoom={100}
            setBuiltInZoomControls={false}
            contentInsetAdjustmentBehavior="never"
            startInLoadingState
            renderLoading={() => (
              <View style={[StyleSheet.absoluteFill, styles.center]}>
                <ActivityIndicator color={INK} />
              </View>
            )}
            onError={() => setFailed(true)}
            onHttpError={e => { if (e.nativeEvent.statusCode >= 500) setFailed(true); }}
          />
        )}
      </View>
    </View>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Tumbleweed />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  page: { position: 'absolute', left: 0, right: 0, backgroundColor: BG },
  web: { flex: 1, backgroundColor: BG },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, backgroundColor: BG },
  title: { fontSize: 24, fontWeight: '700', color: INK, marginBottom: 8 },
  text: { fontSize: 15, color: INK, opacity: 0.75, textAlign: 'center', lineHeight: 22 },
  btn: { marginTop: 20, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 99, backgroundColor: INK },
  btnText: { color: BG, fontSize: 15, fontWeight: '700' },
});
