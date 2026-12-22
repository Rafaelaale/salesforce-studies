Datetime cronTriggerTime = System.now().addMinutes(2);
String cronTriggerStr = '0 ' + cronTriggerTime.time().minute() + ' ' + cronTriggerTime.time().hour() + ' * * ?';
System.schedule('Activities Job', cronTriggerStr, new AccountActivitiesSchedule());