// Tumbleweed in Expo Go: the web app (published on GitHub Pages) shown full screen in a WebView.
// Every change pushed to the site shows up here too, no need to touch this project.
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { requestRecordingPermissionsAsync } from 'expo-audio';

const URL = 'https://elena-nobis.github.io/Tumbleweed/v2/';
const BG = '#F4EBD3';
const INK = '#3A2E2B';

function Tumbleweed() {
  const insets = useSafeAreaInsets();
  const web = useRef(null);
  const [failed, setFailed] = useState(false);
  const [key, setKey] = useState(0); // changing it reloads the page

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

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar style="dark" />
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
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Tumbleweed />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  web: { flex: 1, backgroundColor: BG },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, backgroundColor: BG },
  title: { fontSize: 24, fontWeight: '700', color: INK, marginBottom: 8 },
  text: { fontSize: 15, color: INK, opacity: 0.75, textAlign: 'center', lineHeight: 22 },
  btn: { marginTop: 20, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 99, backgroundColor: INK },
  btnText: { color: BG, fontSize: 15, fontWeight: '700' },
});
