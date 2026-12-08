import { ScrollView, View, Text, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { global } from '../../styles/global';
import { SectionHeader } from '../../components/SectionHeader';
import { colors, spacing, radius, type, shadow } from '../../styles/theme';

const LINKS: { label: string; detail: string; url: string; icon: string }[] = [
  { label: 'Who Are We', detail: 'Our faith, people, and leadership', url: 'https://uccny.org/about', icon: 'people-outline' },
  { label: 'Statement of Faith', detail: 'What guides our shared life', url: 'https://uccny.org/about/statement-of-faith', icon: 'book-outline' },
  { label: 'Associations & Regions', detail: 'Connect with communities nearby', url: 'https://uccny.org/resources/regions', icon: 'map-outline' },
  { label: 'Resources', detail: 'Tools, learning, and justice work', url: 'https://uccny.org/resources', icon: 'library-outline' },
  { label: 'NY School of Ministry', detail: 'Formation and ministry education', url: 'https://uccny.org/sample-page/nysom', icon: 'school-outline' },
  { label: 'Search & Call', detail: 'Ministry opportunities and support', url: 'https://uccny.org/search-and-call', icon: 'search-outline' },
  { label: 'Annual Meeting', detail: 'Our conference-wide gathering', url: 'https://uccny.org/annualmeeting', icon: 'calendar-outline' },
  { label: 'Donate', detail: 'Support the work of UCCNY', url: 'https://uccny.org/donate', icon: 'heart-outline' },
  { label: 'Contact', detail: 'Get in touch with the Conference', url: 'https://uccny.org/about', icon: 'mail-outline' },
];

export default function More() {
  return (
    <SafeAreaView style={global.screen} edges={['top']}>
      <ScrollView contentContainerStyle={global.content} showsVerticalScrollIndicator={false}>
        <SectionHeader eyebrow="New York Conference · UCC" title="More" />
        <Text style={{ color: colors.inkSoft, fontSize: 15, lineHeight: 23, marginBottom: spacing.md, ...type.body }}>
          Find the people, resources, and information that support our shared work across New York.
        </Text>
        <View style={{ marginTop: spacing.xs }}>
          {LINKS.map((l) => (
            <Pressable key={l.label} onPress={() => Linking.openURL(l.url)} accessibilityRole="button" accessibilityLabel={l.label}
              style={({ pressed }) => [{
                flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
                borderWidth: 1, borderColor: colors.line, borderRadius: radius.md,
                paddingVertical: spacing.md, paddingHorizontal: spacing.md, marginBottom: spacing.sm, ...shadow.card,
              }, pressed && { opacity: 0.78 }]}>
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: colors.cardAlt, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md }}>
                <Ionicons name={l.icon as any} size={20} color={colors.navy} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.ink, fontSize: 16, ...type.bodyBold }}>{l.label}</Text>
                <Text style={{ color: colors.inkFaint, fontSize: 12, marginTop: 3, ...type.body }}>{l.detail}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.inkFaint} />
            </Pressable>
          ))}
        </View>
        <View style={{ marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.line }}>
          <Text style={{ color: colors.inkFaint, fontSize: 12, lineHeight: 19, ...type.body }}>PO Box 487, Syracuse, NY 13209</Text>
          <Text style={{ color: colors.inkFaint, fontSize: 12, marginTop: 3, ...type.body }}>© 2026 New York Conference, United Church of Christ</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}