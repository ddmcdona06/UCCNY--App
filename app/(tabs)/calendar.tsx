import { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Calendar, type DateData } from 'react-native-calendars';
import { calendarStyles as s } from '../../styles/calendar.styles';
import { colors } from '../../styles/theme';
import { PhotoHero } from '../../components/PhotoHero';
import { getEvents, type ChurchEvent } from '../../lib/events';
import { scheduleEventReminder, cancelEventReminder } from '../../lib/notifications';
import { EventListItem } from '../../components/EventListItem';

const isoDay = (d: string | Date) => new Date(d).toISOString().slice(0, 10);

export default function CalendarScreen() {
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [selected, setSelected] = useState<string>(isoDay(new Date()));
  const [reminders, setReminders] = useState<Record<string, string>>({});

  useEffect(() => { getEvents().then(setEvents); }, []);

  const marked = useMemo(() => {
    const m: Record<string, any> = {};
    for (const e of events) m[isoDay(e.start)] = { marked: true, dotColor: colors.gold };
    m[selected] = { ...(m[selected] || {}), selected: true, selectedColor: colors.navy };
    return m;
  }, [events, selected]);

  const dayEvents = events.filter((e) => isoDay(e.start) === selected);

  const toggleReminder = async (e: ChurchEvent) => {
    const existing = reminders[e.id];
    if (existing) {
      await cancelEventReminder(existing);
      setReminders((r) => { const next = { ...r }; delete next[e.id]; return next; });
      return;
    }
    const id = await scheduleEventReminder(e, 60);
    if (!id) {
      Alert.alert('Could not set reminder', 'Either notifications are turned off, or the event is less than an hour away.');
      return;
    }
    setReminders((r) => ({ ...r, [e.id]: id }));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <PhotoHero
          image={require('../../assets/heroes/calendar-hero.png')}
          brand
          onMenu={() => router.push('/more')}
          eyebrow="Gather, learn & grow"
          title="What's happening."
          subtitle="Find your next opportunity to connect."
          height={224}
        />
        <View style={s.calendarWrap}>
          <Calendar current={selected} onDayPress={(d: DateData) => setSelected(d.dateString)} markedDates={marked} theme={{
            todayTextColor: colors.til.rose, arrowColor: colors.navy, textMonthFontWeight: '700',
            monthTextColor: colors.ink, dayTextColor: colors.ink, textDisabledColor: colors.inkFaint,
            calendarBackground: colors.card, selectedDayBackgroundColor: colors.navy,
            selectedDayTextColor: colors.white, textDayHeaderFontWeight: '600', textSectionTitleColor: colors.inkFaint,
          }} />
        </View>
        <View style={s.listHeaderWrap}>
          <Text style={s.listEyebrow}>Selected date</Text>
          <Text style={s.listHeader}>{new Date(selected).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
        </View>
        {dayEvents.length === 0 ? (
          <View style={s.emptyWrap}>
            <Text style={s.emptyTitle}>A little room in the schedule</Text>
            <Text style={s.empty}>No events listed for this day. Choose another date to explore the calendar.</Text>
          </View>
        ) : dayEvents.map((e) => <EventListItem key={e.id} event={e} reminderOn={!!reminders[e.id]} onToggleReminder={() => toggleReminder(e)} />)}
      </ScrollView>
    </View>
  );
}
