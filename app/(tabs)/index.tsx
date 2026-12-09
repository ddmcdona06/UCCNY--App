import { ScrollView, View, Text, Pressable, Linking, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { homeStyles as s } from '../../styles/home.styles';
import { colors } from '../../styles/theme';
import { PhotoHero } from '../../components/PhotoHero';

type ExploreItem = {
  title: string;
  icon: string;
  color: string;
  route?: string;
  external?: string;
};

// Home surfaces the two native screens (Together, Calendar) plus the two most
// common website destinations. Search & Call and NYSOM live under More.
const EXPLORE: ExploreItem[] = [
  { title: 'Together in Love', icon: 'heart', color: colors.til.rose, route: '/together' },
  { title: 'Calendar', icon: 'calendar', color: colors.gold, route: '/calendar' },
  { title: 'Who We Are', icon: 'people', color: colors.til.community, external: 'https://uccny.org/about' },
  { title: 'Resources', icon: 'book', color: colors.til.connection, external: 'https://uccny.org/resources' },
];

export default function Home() {
  const open = (t: ExploreItem) => {
    if (t.route) router.push(t.route as any);
    else if (t.external) Linking.openURL(t.external);
  };

  return (
    <View style={s.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        <PhotoHero
          image={require('../../assets/heroes/home-hero.png')}
          brand
          onMenu={() => router.push('/more')}
          eyebrow="New York Conference · UCC"
          title="A place to belong."
          subtitle="Faith, community and connection. Everyone is welcome."
          cta={{ label: 'Explore UCCNY', onPress: () => Linking.openURL('https://uccny.org') }}
          height={330}
        />

        {/* Featured event */}
        <View style={s.featureWrap}>
          <Pressable
            style={s.feature}
            onPress={() => Linking.openURL('https://uccny.org/annualmeeting')}
            accessibilityRole="button"
            accessibilityLabel="Annual Meeting: Revive and Resist, Silver Bay YMCA, Lake George, May 15 to 16"
          >
            <Image source={require('../../assets/heroes/featured-event.png')} style={s.featureImg} resizeMode="cover" />
            <Image source={require('../../assets/heroes/scrim.png')} style={s.featureScrim} resizeMode="stretch" />
            <View style={s.featureBody}>
              <Text style={s.featureTag}>Featured event</Text>
              <Text style={s.featureTitle}>Annual Meeting</Text>
              <Text style={s.featureSub}>Revive &amp; Resist · Gather. Connect. Take action.</Text>
              <View style={s.featureMeta}>
                <View style={s.metaItem}>
                  <Ionicons name="calendar-outline" size={13} color={colors.gold} />
                  <Text style={s.metaText}>May 15–16</Text>
                </View>
                <View style={s.metaItem}>
                  <Ionicons name="location-outline" size={13} color={colors.gold} />
                  <Text style={s.metaText}>Silver Bay YMCA</Text>
                </View>
              </View>
            </View>
          </Pressable>
        </View>

        {/* Explore */}
        <Text style={s.exploreHeading}>Explore</Text>
        <View style={s.grid}>
          {EXPLORE.map((t) => (
            <View key={t.title} style={s.cell}>
              <Pressable
                style={s.card}
                onPress={() => open(t)}
                accessibilityRole="button"
                accessibilityLabel={t.title}
              >
                <Ionicons name={t.icon as any} size={28} color={t.color} />
                <Text style={s.cardLabel}>{t.title}</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
