import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC' },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 30,
  },
  logoContainer: { alignItems: 'center', marginTop: 60, marginBottom: 10 },
  logoMark: { width: 64, height: 64, borderRadius: 18, backgroundColor: '#6A5AE0', alignItems: 'center', justifyContent: 'center' },
  logoMarkText: { color: '#FFFFFF', fontSize: 28, fontWeight: '800' },
  logo: {
    width: 90, // smaller = real app, not demo
    height: 90,
  },
  appName: { fontSize: 24, fontWeight: '800', color: '#18202F', marginTop: 12 },
  welcome: {
    fontSize: 13,
    color: '#555',
    marginTop: 6,
    fontWeight: '600',
  },
  twiHint: {
    fontSize: 11,
    color: '#999',
    marginTop: 3,
    fontStyle: 'italic',
  },
  inputContainer: { width: '100%', maxWidth: 460, alignSelf: 'center', paddingHorizontal: 20, marginTop: 20 },
  label: {
    fontSize: 11,
    fontWeight: '800',
    color: '#888',
    marginLeft: 4,
    marginBottom: 6,
    marginTop: 16,
    letterSpacing: 0.5,
  },
  input: {
    height: 54,
    backgroundColor: '#fff',
    width: '100%',
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eee',
    fontSize: 15,
    color: '#111',
    elevation: 2,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  forgotText: {
    color: '#888',
    fontSize: 12,
  },
  customBotton: {
    height: 54,
    marginTop: 28,
    backgroundColor: '#6A5AE0',
    width: '100%',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  textt: {
    color: 'white',
    fontSize: 15,
    fontWeight: '800',
  },
  signupContainer: {
    flexDirection: 'row',
    marginTop: 22,
    alignSelf: 'center',
  },
  signText: {
    color: '#777',
    fontSize: 13,
  },
  signupLink: {
    fontWeight: '800',
    color: '#111',
    marginLeft: 4,
  },
  footer: {
    textAlign: 'center',
    fontSize: 10,
    color: '#bbb',
    marginTop: 20,
  }
});

export default styles;