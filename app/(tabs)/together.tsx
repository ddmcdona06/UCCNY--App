import { ScrollView, View, Text, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { togetherStyles as s } from '../../styles/together.styles';
import { colors, spacing } from '../../styles/theme';

const PILLARS = [
  { name: 'Love', color: colors.til.love, body: 'Transforming lives through the welcome and belonging at the heart of the gospel.' },
  { name: 'Community', color: colors.til.community, body: 'Support and education for clergy and lay leaders across the Conference.' },
  { name: 'Connection', color: colors.til.connection, body: 'Helping congregations build innovative, collaborative ministry together.' },
];

export default function Together() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View style={s.prideBar}>{colors.pride.map((c) => <View key={c} style={[s.prideSeg, { backgroundColor: c }]} />)}</View>
        <View style={s.hero}>
          <Text style={s.eyebrow}>A UCCNY initiative</Text>
          <Text style={s.title}>Together in Love</Text>
          <Text style={s.lead}>A Conference-wide initiative to transform lives through the power of Love, Community, and Connection — providing support and education for our clergy and lay leaders, and helping congregations develop innovative, collaborative ministry.</Text>
        </View>
        <Text style={s.sectionLabel}>Three ways we grow together</Text>
        <View style={{ paddingHorizontal: spacing.md }}>
          {PILLARS.map((p) => <View key={p.name} style={s.pillar}>
            <View style={[s.pillarAccent, { backgroundColor: p.color }]} />
            <View style={s.pillarBody}>
              <Text style={s.pillarTitle}>{p.name}</Text>
              <Text style={s.pillarText}>{p.body}</Text>
            </View>
          </View>)}
        </View>
        <View style={s.card}>
          <Text style={s.cardEyebrow}>Open hearts. Open doors.</Text>
          <Text style={s.cardTitle}>What "Open & Affirming" means</Text>
          <Text style={s.cardBody}>An Open & Affirming congregation makes a public covenant to welcome people of every sexual orientation and gender identity into full participation — membership, leadership, marriage, and ministry.</Text>
        </View>
        <View style={{ paddingHorizontal: spacing.md }}>
          <Pressable style={s.cta} onPress={() => Linking.openURL('https://www.aplos.com/aws/give/NewYorkConferenceUCC/TIL')}><Text style={s.ctaText}>Donate to Together in Love</Text></Pressable>
          <Pressable style={[s.cta, { backgroundColor: colors.til.rose, marginTop: spacing.sm }]} onPress={() => Linking.openURL('https://www.shelbygiving.com/App/Form/036023fe-5ad8-4d75-8049-c3dbce22c327')}><Text style={[s.ctaText, { color: colors.white }]}>Take the Pledge</Text></Pressable>
        </View>
        <View style={s.quote}>
          <Text style={s.quoteText}>"Never place a period where God has placed a comma."</Text>
          <Text style={s.quoteAttr}>— UCC Motto · God is still speaking</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}