import json, sys
sys.path.insert(0,'/home/claude/tools'); from mscripts import V
TAGS = {
 'm01':'#BallLosses #MatchAnalysis #AOFMatchTag','m02':'#Pressing #PlayerTracking #AOFMatchTag','m03':'#PressingTrap #OppositionAnalysis #AOFMatchTag',
 'm04':'#xG #FootballData #AOFMatchTag','m05':'#Cutback #ChanceCreation #AOFMatchTag','m06':'#LowBlock #PassMap #AOFMatchTag',
 'm07':'#CounterAttack #Transitions #AOFMatchTag','m08':'#Corners #SetPieces #AOFMatchTag','m09':'#HalfTime #FootballCoach #AOFMatchTag',
 'm10':'#PassNetwork #Midfield #AOFMatchTag','m11':'#FieldTilt #FootballData #AOFMatchTag','m12':'#PPDA #Pressing #AOFMatchTag',
 'm13':'#ThirdManRun #FootballTactics #AOFMatchTag','m14':'#SwitchOfPlay #Defending #AOFMatchTag','m15':'#BuildUp #442 #AOFMatchTag',
 'm16':'#Scouting #OppositionAnalysis #AOFMatchTag','m17':'#SecondBalls #FootballTactics #AOFMatchTag','m18':'#Overlap #FullBacks #AOFMatchTag',
 'm19':'#DefendingCrosses #SetPieces #AOFMatchTag','m20':'#VideoAnalysis #FootballCoach #AOFMatchTag'}
out = {}
for v in V:
    s = v['seg']
    txt = (f"{s[0]} ⚽\n\n{s[2]} {s[6]}\n\nFind it in your own match with AOF Match Tag, the free analysis app for phone and laptop.\n\n"
           f"💬 Comment FOOTBALL and follow @abdessonfootball, and I'll DM you the free app.\n"
           f"📲 Or get it now: https://abdesson.com/football/match-tag\n\n{TAGS[v['id']]}")
    out[v['id']] = {'title': v['title'], 'text': txt}
json.dump(out, open('/home/claude/out/captions.json','w'), indent=1, ensure_ascii=False)
print(out['m01']['text'])
