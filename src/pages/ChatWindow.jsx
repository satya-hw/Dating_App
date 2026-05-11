import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const mockUsers = {
  1: { 
    name: "Sarah Chen", 
    age: 25,
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    online: true,
    verified: true,
    lastSeen: "Active now"
  },
  2: { 
    name: "Alex Thompson", 
    age: 28,
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    online: true,
    verified: false,
    lastSeen: "Active now"
  },
  3: { 
    name: "Emma Wilson", 
    age: 26,
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    online: false,
    verified: true,
    lastSeen: "2 hours ago"
  },
  4: { 
    name: "Michael Park", 
    age: 29,
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    online: false,
    verified: true,
    lastSeen: "1 hour ago"
  },
  5: { 
    name: "Jessica Lee", 
    age: 24,
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    online: true,
    verified: false,
    lastSeen: "Active now"
  },
  6: { 
    name: "David Martinez", 
    age: 31,
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    online: false,
    verified: true,
    lastSeen: "Yesterday"
  }
};

const initialMessages = {
  1: [
    { id: 1, text: "Hey! How was your day? Would love to grab coffee sometime! ", sender: "other", timestamp: "2:30 PM" },
    { id: 2, text: "Hi Sarah! My day was pretty good, thanks for asking! Coffee sounds great! ", sender: "me", timestamp: "2:32 PM" },
    { id: 3, text: "Awesome! How about this Friday afternoon? There's a cute café downtown I've been wanting to try", sender: "other", timestamp: "2:33 PM" },
    { id: 4, text: "Perfect! Friday works for me. What time works best for you?", sender: "me", timestamp: "2:35 PM" },
    { id: 5, text: "How about 3 PM? Or if you prefer later, we could do 4 PM", sender: "other", timestamp: "2:36 PM" },
  ],
  2: [
    { id: 1, text: "That sounds amazing! When are you free?", sender: "other", timestamp: "1:15 PM" },
    { id: 2, text: "I'm free this weekend! Saturday or Sunday works for me", sender: "me", timestamp: "1:20 PM" },
  ],
  3: [
    { id: 1, text: "Thanks for the great conversation yesterday!", sender: "other", timestamp: "Yesterday" },
    { id: 2, text: "You too! Had a really nice time", sender: "me", timestamp: "Yesterday" },
  ],
  4: [
    { id: 1, text: "Looking forward to our date tonight! ", sender: "other", timestamp: "3 hours ago" },
    { id: 2, text: "Me too! Can't wait to see you", sender: "me", timestamp: "3 hours ago" },
  ],
  5: [
    { id: 1, text: "What's your favorite restaurant in the city?", sender: "other", timestamp: "Yesterday" },
  ],
  6: [
    { id: 1, text: "Have a great weekend! ", sender: "other", timestamp: "2 days ago" },
    { id: 2, text: "You too! Thanks!", sender: "me", timestamp: "2 days ago" },
  ]
};

const emojiCategories = {
  faces: [
    { symbol: "😀", name: "grinning_face" },
    { symbol: "😃", name: "grinning_face_with_big_eyes" },
    { symbol: "😄", name: "grinning_face_with_smiling_eyes" },
    { symbol: "😁", name: "beaming_face_with_smiling_eyes" },
    { symbol: "😅", name: "grinning_face_with_sweat" },
    { symbol: "😂", name: "face_with_tears_of_joy" },
    { symbol: "🤣", name: "rolling_on_the_floor_laughing" },
    { symbol: "😊", name: "smiling_face_with_smiling_eyes" },
    { symbol: "😇", name: "smiling_face_with_halo" },
    { symbol: "🙂", name: "slightly_smiling_face" },
    { symbol: "😉", name: "winking_face" },
    { symbol: "😌", name: "relieved_face" },
    { symbol: "😍", name: "smiling_face_with_heart_eyes" },
    { symbol: "🥰", name: "smiling_face_with_hearts" },
    { symbol: "😘", name: "face_blowing_a_kiss" },
    { symbol: "😗", name: "kissing_face" },
    { symbol: "😙", name: "kissing_face_with_smiling_eyes" },
    { symbol: "😚", name: "kissing_face_with_closed_eyes" },
    { symbol: "😋", name: "face_savoring_food" },
    { symbol: "😛", name: "face_with_tongue" },
    { symbol: "😜", name: "winking_face_with_tongue" },
    { symbol: "🤪", name: "zany_face" },
    { symbol: "😝", name: "squinting_face_with_tongue" },
    { symbol: "🤗", name: "hugging_face" },
    { symbol: "🤭", name: "face_with_hand_over_mouth" },
    { symbol: "🤫", name: "shushing_face" },
    { symbol: "🤔", name: "thinking_face" },
    { symbol: "😐", name: "neutral_face" },
    { symbol: "😑", name: "expressionless_face" },
    { symbol: "😶", name: "face_without_mouth" },
    { symbol: "😏", name: "smirking_face" },
    { symbol: "😒", name: "unamused_face" },
    { symbol: "🙄", name: "face_with_rolling_eyes" },
    { symbol: "😬", name: "grimacing_face" },
    { symbol: "🤥", name: "lying_face" },
    { symbol: "😌", name: "relieved_face" },
    { symbol: "😔", name: "pensive_face" },
    { symbol: "😪", name: "sleepy_face" },
    { symbol: "😴", name: "sleeping_face" },
    { symbol: "😷", name: "face_with_medical_mask" },
    { symbol: "🤒", name: "face_with_thermometer" },
    { symbol: "🤕", name: "face_with_head_bandage" },
    { symbol: "🤢", name: "nauseated_face" },
    { symbol: "🤮", name: "face_vomiting" },
    { symbol: "🤧", name: "sneezing_face" },
    { symbol: "😵", name: "dizzy_face" },
    { symbol: "🤯", name: "exploding_head" },
    { symbol: "🤠", name: "cowboy_hat_face" },
    { symbol: "😎", name: "smiling_face_with_sunglasses" },
    { symbol: "🥸", name: "disguised_face" },
    { symbol: "🤡", name: "clown_face" },
    { symbol: "😈", name: "smiling_face_with_horns" },
    { symbol: "👿", name: "angry_face_with_horns" },
    { symbol: "💀", name: "skull" },
    { symbol: "☠️", name: "skull_and_crossbones" },
    { symbol: "😡", name: "enraged_face" },
    { symbol: "😠", name: "angry_face" },
    { symbol: "🤬", name: "face_with_symbols_on_mouth" },
    { symbol: "😤", name: "face_with_steam_from_nose" },
    { symbol: "😳", name: "flushed_face" },
    { symbol: "😱", name: "face_screaming_in_fear" },
    { symbol: "😨", name: "face_with_open_mouth_and_cold_sweat" },
    { symbol: "😰", name: "face_with_open_mouth_and_cold_sweat" },
    { symbol: "😥", name: "sad_but_relieved_face" },
    { symbol: "😢", name: "crying_face" },
    { symbol: "😭", name: "loudly_crying_face" },
    { symbol: "😿", name: "crying_cat_face" },
    { symbol: "😾", name: "pouting_cat_face" },
    { symbol: "😺", name: "grinning_cat_face" },
    { symbol: "😸", name: "grinning_cat_face_with_smiling_eyes" },
    { symbol: "😹", name: "cat_with_tears_of_joy" },
    { symbol: "😻", name: "smiling_cat_face_with_heart_eyes" },
    { symbol: "😼", name: "cat_with_wry_smile" },
    { symbol: "😽", name: "kissing_cat_face" },
    { symbol: "🙀", name: "weary_cat_face" },
    { symbol: "😿", name: "crying_cat_face" }
  ],
  love: [
    { symbol: "❤️", name: "red_heart" },
    { symbol: "🧡", name: "orange_heart" },
    { symbol: "💛", name: "yellow_heart" },
    { symbol: "💚", name: "green_heart" },
    { symbol: "💙", name: "blue_heart" },
    { symbol: "💜", name: "purple_heart" },
    { symbol: "🖤", name: "black_heart" },
    { symbol: "🤍", name: "white_heart" },
    { symbol: "🤎", name: "brown_heart" },
    { symbol: "💔", name: "broken_heart" },
    { symbol: "❣️", name: "exclamation_heart" },
    { symbol: "💕", name: "two_hearts" },
    { symbol: "💞", name: "revolving_hearts" },
    { symbol: "💓", name: "beating_heart" },
    { symbol: "💗", name: "growing_heart" },
    { symbol: "💖", name: "sparkling_heart" },
    { symbol: "💘", name: "cupid" },
    { symbol: "💝", name: "heart_with_arrow" },
    { symbol: "❤️‍🔥", name: "heart_on_fire" },
    { symbol: "❤️‍🩹", name: "mending_heart" },
    { symbol: "💌", name: "love_letter" },
    { symbol: "🧸", name: "teddy_bear" },
    { symbol: "💋", name: "kiss_mark" },
    { symbol: "🌹", name: "rose" },
    { symbol: "🥀", name: "wilted_flower" },
    { symbol: "💐", name: "bouquet" },
    { symbol: "🌷", name: "tulip" },
    { symbol: "🌸", name: "cherry_blossom" },
    { symbol: "🌺", name: "hibiscus" },
    { symbol: "🌻", name: "sunflower" },
    { symbol: "🌹", name: "rose" },
    { symbol: "🏵️", name: "rosette" },
    { symbol: "🌼", name: "blossom" },
    { symbol: "🌷", name: "tulip" },
    { symbol: "💏", name: "kiss" },
    { symbol: "💑", name: "couple_with_heart" },
    { symbol: "👩‍❤️‍💋‍👨", name: "kiss" },
    { symbol: "👨‍❤️‍💋‍👨", name: "kiss_man_man" },
    { symbol: "👩‍❤️‍�‍👩", name: "kiss_woman_woman" },
    { symbol: "�💞", name: "revolving_hearts" },
    { symbol: "💓", name: "beating_heart" },
    { symbol: "💗", name: "growing_heart" },
    { symbol: "💖", name: "sparkling_heart" },
    { symbol: "💘", name: "cupid" },
    { symbol: "💝", name: "heart_with_arrow" },
    { symbol: "❤️‍🔥", name: "heart_on_fire" },
    { symbol: "❤️‍🩹", name: "mending_heart" },
    { symbol: "💌", name: "love_letter" },
    { symbol: "🧸", name: "teddy_bear" },
    { symbol: "💋", name: "kiss_mark" },
    { symbol: "🌹", name: "rose" },
    { symbol: "🥀", name: "wilted_flower" },
    { symbol: "💐", name: "bouquet" },
    { symbol: "🌷", name: "tulip" },
    { symbol: "🌸", name: "cherry_blossom" },
    { symbol: "🌺", name: "hibiscus" },
    { symbol: "🌻", name: "sunflower" },
    { symbol: "🌹", name: "rose" },
    { symbol: "🏵️", name: "rosette" },
    { symbol: "🌼", name: "blossom" },
    { symbol: "🌷", name: "tulip" },
    { symbol: "💏", name: "kiss" },
    { symbol: "💑", name: "couple_with_heart" },
    { symbol: "👩‍❤️‍💋‍👨", name: "kiss" },
    { symbol: "👨‍❤️‍💋‍👨", name: "kiss_man_man" },
    { symbol: "👩‍❤️‍💋‍👩", name: "kiss_woman_woman" }
  ],
  gestures: [
    { symbol: "👍", name: "thumbs_up" },
    { symbol: "👎", name: "thumbs_down" },
    { symbol: "👌", name: "ok_hand" },
    { symbol: "✌️", name: "victory_hand" },
    { symbol: "🤞", name: "crossed_fingers" },
    { symbol: "🤟", name: "love_you_gesture" },
    { symbol: "🤘", name: "sign_of_the_horns" },
    { symbol: "🤙", name: "call_me_hand" },
    { symbol: "👈", name: "backhand_index_pointing_left" },
    { symbol: "👉", name: "backhand_index_pointing_right" },
    { symbol: "👆", name: "backhand_index_pointing_up" },
    { symbol: "👇", name: "backhand_index_pointing_down" },
    { symbol: "☝️", name: "index_pointing_up" },
    { symbol: "✋", name: "raised_hand" },
    { symbol: "🤚", name: "raised_back_of_hand" },
    { symbol: "🖐️", name: "hand_with_fingers_splayed" },
    { symbol: "🖖", name: "vulcan_salute" },
    { symbol: "👋", name: "waving_hand" },
    { symbol: "🤝", name: "handshake" },
    { symbol: "🙏", name: "folded_hands" },
    { symbol: "💪", name: "flexed_biceps" },
    { symbol: "🦾", name: "mechanical_arm" },
    { symbol: "🦿", name: "mechanical_leg" },
    { symbol: "🦵", name: "leg" },
    { symbol: "🦶", name: "foot" },
    { symbol: "👏", name: "clapping_hands" },
    { symbol: "🙌", name: "raising_hands" },
    { symbol: "👐", name: "open_hands" },
    { symbol: "🤲", name: "palms_up_together" },
    { symbol: "🤏", name: "left_fist" },
    { symbol: "🤜", name: "right_fist" },
    { symbol: "🤛", name: "left-facing_fist" },
    { symbol: "🤝", name: "handshake" },
    { symbol: "🙏", name: "folded_hands" },
    { symbol: "🤲", name: "palms_up_together" },
    { symbol: "👐", name: "open_hands" },
    { symbol: "🙌", name: "raising_hands" },
    { symbol: "👏", name: "clapping_hands" },
    { symbol: "🤝", name: "handshake" },
    { symbol: "👍", name: "thumbs_up" },
    { symbol: "👎", name: "thumbs_down" },
    { symbol: "👌", name: "ok_hand" },
    { symbol: "✌️", name: "victory_hand" },
    { symbol: "🤞", name: "crossed_fingers" },
    { symbol: "🤟", name: "love_you_gesture" },
    { symbol: "🤘", name: "sign_of_the_horns" },
    { symbol: "🤙", name: "call_me_hand" }
  ],
  fun: [
    { symbol: "🎉", name: "party_popper" },
    { symbol: "🎊", name: "confetti_ball" },
    { symbol: "🎈", name: "balloon" },
    { symbol: "🎁", name: "wrapped_gift" },
    { symbol: "🎂", name: "birthday_cake" },
    { symbol: "🍰", name: "shortcake" },
    { symbol: "🧁", name: "cupcake" },
    { symbol: "🎯", name: "direct_hit" },
    { symbol: "🎪", name: "circus_tent" },
    { symbol: "🎭", name: "performing_arts" },
    { symbol: "🎨", name: "artist_palette" },
    { symbol: "🎬", name: "clapper_board" },
    { symbol: "🎤", name: "microphone" },
    { symbol: "🎧", name: "headphone" },
    { symbol: "🎮", name: "video_game" },
    { symbol: "🕹️", name: "joystick" },
    { symbol: "🎲", name: "game_die" },
    { symbol: "♠️", name: "spade_suit" },
    { symbol: "♥️", name: "heart_suit" },
    { symbol: "♦️", name: "diamond_suit" },
    { symbol: "♣️", name: "club_suit" },
    { symbol: "🃏", name: "joker" },
    { symbol: "🀄", name: "mahjong_red_dragon" },
    { symbol: "🎴", name: "flower_playing_cards" },
    { symbol: "🎰", name: "slot_machine" },
    { symbol: "🎳", name: "bowling" },
    { symbol: "🎯", name: "direct_hit" },
    { symbol: "🪀", name: "kendama" },
    { symbol: "🪁", name: "kite" },
    { symbol: "🔥", name: "fire" },
    { symbol: "💥", name: "collision" },
    { symbol: "💫", name: "dizzy" },
    { symbol: "✨", name: "sparkles" },
    { symbol: "⭐", name: "star" },
    { symbol: "🌟", name: "glowing_star" },
    { symbol: "💫", name: "dizzy" },
    { symbol: "🌠", name: "shooting_star" },
    { symbol: "🌌", name: "milky_way" },
    { symbol: "☀️", name: "sun" },
    { symbol: "🌤️", name: "sun_behind_small_cloud" },
    { symbol: "⛅", name: "cloud" },
    { symbol: "🌥️", name: "sun_behind_large_cloud" },
    { symbol: "☁️", name: "cloud" },
    { symbol: "🌦️", name: "sun_behind_rain_cloud" },
    { symbol: "🌧️", name: "cloud_with_rain" },
    { symbol: "⛈️", name: "cloud_with_lightning_and_rain" },
    { symbol: "🌩️", name: "cloud_with_lightning" },
    { symbol: "🌨️", name: "cloud_with_snow" },
    { symbol: "❄️", name: "snowflake" },
    { symbol: "🌬️", name: "wind_face" },
    { symbol: "🌪️", name: "tornado" },
    { symbol: "🌈", name: "rainbow" },
    { symbol: "⚡", name: "high_voltage" },
    { symbol: "🌙", name: "crescent_moon" },
    { symbol: "🌛", name: "first_quarter_moon_with_face" },
    { symbol: "🌜", name: "last_quarter_moon_with_face" },
    { symbol: "🌚", name: "new_moon_with_face" },
    { symbol: "🌝", name: "full_moon_with_face" },
    { symbol: "🌞", name: "sun_with_face" },
    { symbol: "⭐", name: "star" },
    { symbol: "🌟", name: "glowing_star" },
    { symbol: "✨", name: "sparkles" },
    { symbol: "🍕", name: "pizza" },
    { symbol: "🍔", name: "hamburger" },
    { symbol: "🍟", name: "french_fries" },
    { symbol: "🌭", name: "hot_dog" },
    { symbol: "🍿", name: "popcorn" },
    { symbol: "🥤", name: "cup_with_straw" },
    { symbol: "🍹", name: "tropical_drink" },
    { symbol: "🍺", name: "beer_mug" },
    { symbol: "🍷", name: "wine_glass" },
    { symbol: "🥂", name: "clinking_glasses" },
    { symbol: "🍾", name: "bottle_with_popping_cork" },
    { symbol: "🎂", name: "birthday_cake" },
    { symbol: "🍰", name: "shortcake" },
    { symbol: "🧁", name: "cupcake" },
    { symbol: "🍪", name: "cookie" },
    { symbol: "🍩", name: "doughnut" },
    { symbol: "🍨", name: "ice_cream" },
    { symbol: "🍦", name: "soft_ice_cream" },
    { symbol: "🥧", name: "ice_cream" },
    { symbol: "🍫", name: "shaved_ice" },
    { symbol: "🍭", name: "lollipop" },
    { symbol: "🍮", name: "candy" },
    { symbol: "🍬", name: "candy" },
    { symbol: "🍯", name: "honey_pot" },
    { symbol: "🍎", name: "red_apple" },
    { symbol: "🍏", name: "green_apple" },
    { symbol: "🍊", name: "orange" },
    { symbol: "🍋", name: "lemon" },
    { symbol: "🍌", name: "banana" },
    { symbol: "🍉", name: "watermelon" },
    { symbol: "🍇", name: "grapes" },
    { symbol: "🍓", name: "strawberry" },
    { symbol: "🍒", name: "cherries" },
    { symbol: "🍑", name: "peach" },
    { symbol: "🥭", name: "mango" },
    { symbol: "🍍", name: "pineapple" },
    { symbol: "🥥", name: "coconut" },
    { symbol: "🥝", name: "avocado" },
    { symbol: "🍅", name: "tomato" },
    { symbol: "🍆", name: "eggplant" },
    { symbol: "🥑", name: "avocado" },
    { symbol: "🥦", name: "broccoli" },
    { symbol: "🥬", name: "leafy_green" },
    { symbol: "🥒", name: "cucumber" },
    { symbol: "🌶", name: "hot_pepper" },
    { symbol: "🫑", name: "bell_pepper" },
    { symbol: "🌽", name: "corn" },
    { symbol: "🥕", name: "carrot" },
    { symbol: "🥔", name: "potato" },
    { symbol: "🍠", name: "sweet_potato" },
    { symbol: "🥐", name: "bird" },
    { symbol: "🐓", name: "rooster" },
    { symbol: "🦆", name: "duck" },
    { symbol: "🦅", name: "eagle" },
    { symbol: "🦉", name: "owl" },
    { symbol: "🦇", name: "bat" },
    { symbol: "🐺", name: "wolf" },
    { symbol: "🦊", name: "fox" },
    { symbol: "🐻", name: "bear" },
    { symbol: "🐼", name: "panda" },
    { symbol: "🐨", name: "koala" },
    { symbol: "🐯", name: "raccoon" },
    { symbol: "🦘", name: "kangaroo" },
    { symbol: "🦡", name: "badger" },
    { symbol: "🐾", name: "paw_prints" },
    { symbol: "🦃", name: "turkey" },
    { symbol: "🐔", name: "chicken" },
    { symbol: "🐓", name: "rooster" },
    { symbol: "🐣", name: "hatching_chick" },
    { symbol: "🐤", name: "baby_chick" },
    { symbol: "🐥", name: "front_facing_baby_chick" },
    { symbol: "🐦", name: "bird" },
    { symbol: "🐧", name: "penguin" },
    { symbol: "🕊️", name: "dove" },
    { symbol: "🦅", name: "eagle" },
    { symbol: "🦆", name: "duck" },
    { symbol: "🦢", name: "swan" },
    { symbol: "🦉", name: "owl" },
    { symbol: "🦤", name: "dodo" },
    { symbol: "🪶", name: "feather" },
    { symbol: "🐦‍⬛", name: "black_bird" },
    { symbol: "🐧", name: "penguin" },
    { symbol: "🕊️", name: "dove" },
    { symbol: "🦅", name: "eagle" },
    { symbol: "🦆", name: "duck" },
    { symbol: "🦢", name: "swan" },
    { symbol: "🦉", name: "owl" },
    { symbol: "🦤", name: "dodo" },
    { symbol: "🪶", name: "feather" },
    { symbol: "🐦‍⬛", name: "black_bird" }
  ]
};

function ChatWindow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialMessages[id] || []);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [activeEmojiCategory, setActiveEmojiCategory] = useState("faces");
  const [showFeaturesMenu, setShowFeaturesMenu] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [reportReason, setReportReason] = useState("");
  const [isOnline, setIsOnline] = useState(mockUsers[id]?.online || false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const audioInputRef = useRef(null);
  const videoRef = useRef(null);

  const user = mockUsers[id] || {
    name: "Unknown User",
    age: 25,
    image: "https://randomuser.me/api/portraits/lego/1.jpg",
    online: false,
    verified: false,
    lastSeen: "Unknown"
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Simulate typing indicator
    const typingTimeout = setTimeout(() => {
      setIsTyping(false);
    }, 3000);

    return () => clearTimeout(typingTimeout);
  }, [isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Options menu handlers
  const handleViewContact = () => {
    setShowContactModal(true);
    setShowOptionsMenu(false);
  };

  const handleSearch = () => {
    setShowSearchModal(true);
    setShowOptionsMenu(false);
    setSearchQuery("");
    setFilteredMessages(messages);
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear all messages? This action cannot be undone.")) {
      setMessages([]);
      setShowOptionsMenu(false);
      // Show success message
      const successMessage = {
        id: Date.now(),
        text: "Chat cleared successfully",
        sender: "system",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: false
      };
      setTimeout(() => {
        setMessages([successMessage]);
      }, 100);
    }
  };

  const handleAbout = () => {
    setShowAboutModal(true);
    setShowOptionsMenu(false);
  };

  const handleReport = () => {
    setShowReportModal(true);
    setShowOptionsMenu(false);
    setReportReason("");
  };

  const handleBlock = () => {
    if (window.confirm(`Are you sure you want to block ${user.name}? You won't receive messages from this user anymore.`)) {
      // Add to blocked users (in real app, this would be stored in backend)
      const blockedUsers = JSON.parse(localStorage.getItem('blockedUsers') || '[]');
      blockedUsers.push(id);
      localStorage.setItem('blockedUsers', JSON.stringify(blockedUsers));
      
      alert(`${user.name} has been blocked`);
      navigate("/chats");
    }
    setShowOptionsMenu(false);
  };

  // Search functionality
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    if (query.trim() === "") {
      setFilteredMessages(messages);
    } else {
      const filtered = messages.filter(msg => 
        msg.text.toLowerCase().includes(query)
      );
      setFilteredMessages(filtered);
    }
  };

  // Submit report
  const handleSubmitReport = () => {
    if (reportReason.trim() === "") {
      alert("Please select a reason for reporting");
      return;
    }
    
    // In real app, this would send to backend
    const reports = JSON.parse(localStorage.getItem('reports') || '[]');
    reports.push({
      userId: id,
      userName: user.name,
      reason: reportReason,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('reports', JSON.stringify(reports));
    
    alert(`Report submitted: ${reportReason}`);
    setShowReportModal(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showOptionsMenu && !event.target.closest('.options-menu-container')) {
        setShowOptionsMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showOptionsMenu]);
  const validateMessage = (message) => {
    // Phone number regex patterns (including single numbers and short numbers)
    const phonePatterns = [
      /\b\d{1,4}\b/g, // Single numbers up to 4 digits (catches all single numbers)
      /\b\d{5}\b/g, // 5-digit numbers
      /\b\d{6}\b/g, // 6-digit numbers
      /\b\d{7}\b/g, // 7-digit numbers
      /\b\d{8}\b/g, // 8-digit numbers
      /\b\d{9}\b/g, // 9-digit numbers
      /\b\d{10}\b/g, // 10-digit numbers
      /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, // XXX-XXX-XXXX, XXX.XXX.XXXX, XXX XXX XXXX
      /\b\+?\d{1,3}[-.\s]?\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, // +1-XXX-XXX-XXXX, international
      /\b\d{5}[-.\s]?\d{5}\b/g, // XXXXX-XXXXX (some Indian formats)
      /\b\d{4}[-.\s]?\d{3}[-.\s]?\d{3}\b/g, // XXXX-XXX-XXX
    ];

    // Email regex pattern
    const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

    // Social media platform patterns
    const socialMediaPatterns = [
      // Major platforms
      /\b(telegram|instagram|facebook|twitter|x|whatsapp|snapchat|tiktok|youtube|linkedin|pinterest|reddit|discord|skype|viber|signal|wechat|line|kakao|zoom|meet|teams|slack|gmail|yahoo|outlook|hotmail|aol|icloud|protonmail|tutanota)\b/gi,
      
      // Alternative spellings and variations
      /\b(tele|insta|fb|twit|yt|ig|ig|tiktok|tik|snap|sc|discord|dc|skype|viber|signal|wechat|line|kakao|zoom|meet|teams|slack|mail|email|e-mail)\b/gi,
      
      // Social media terms and actions
      /\b(follow|like|share|subscribe|comment|dm|pm|direct message|add|connect|invite|tag|mention|@|#hashtag|#)\b/gi,
      
      // Account and profile terms
      /\b(username|user|id|handle|profile|account|page|channel|group|bio|link|url|website|blog|vlog|podcast|stream|live|story|reel|short)\b/gi,
      
      // Contact sharing terms
      /\b(call|text|phone|mobile|cell|contact|number|digits|digits|whatsapp|telegram|signal|viber|skype|zoom|meet|call me|text me|dm me|message me|reach out|get in touch)\b/gi,
      
      // Platform-specific terms
      /\b(insta|fb|twit|yt|tik|snap|sc|discord|dc|tele|whatsapp|wa|signal|vib|skype|zoom|meet|teams|slack|mail|gmail|yahoo|outlook|hotmail|aol|icloud|proton|tutanota)\b/gi,
      
      // URLs and links
      /(https?:\/\/(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/\S*)?|www\.[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/\S*)?|[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/\S*)?)/gi,
      
      // Common social media handles and patterns
      /@[a-zA-Z0-9_]+/g,
      /#[a-zA-Z0-9_]+/g,
      /\b(link|bio|profile|page|contact|reach|follow|add|connect)\b/gi,
      
      // Messaging apps and services
      /\b(telegram|whatsapp|signal|viber|skype|zoom|teams|meet|discord|slack|line|wechat|kakao|viber|hangouts|allo|duo|facetime|imo|imo|textnow|google voice|magicjack)\b/gi,
      
      // Email services and providers
      /\b(gmail|yahoo|outlook|hotmail|aol|icloud|protonmail|tutanota|mail\.com|email\.com|gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|aol\.com|icloud\.com)\b/gi,
    ];

    // Check for phone numbers
    for (const pattern of phonePatterns) {
      if (pattern.test(message)) {
        return {
          isValid: false,
          type: 'phone',
          message: 'Phone numbers and numeric digits are not allowed in messages for privacy reasons.'
        };
      }
    }

    // Check for emails
    if (emailPattern.test(message)) {
      return {
        isValid: false,
        type: 'email',
        message: 'Email addresses are not allowed in messages for privacy reasons.'
      };
    }

    // Check for social media references
    for (const pattern of socialMediaPatterns) {
      if (pattern.test(message)) {
        return {
          isValid: false,
          type: 'social_media',
          message: 'Social media accounts, platforms, and contact information are not allowed in messages for privacy and safety reasons.'
        };
      }
    }

    return { isValid: true };
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Validate message for phone numbers and emails
    const validation = validateMessage(input.trim());
    if (!validation.isValid) {
      // Show error message as a system message
      const errorMessage = {
        id: messages.length + 1,
        text: `Cannot send message: ${validation.message}`,
        sender: "system",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };

      setMessages([...messages, errorMessage]);
      setInput("");
      setShowEmojiPicker(false);
      scrollToBottom();
      return;
    }

    const newMessage = {
      id: messages.length + 1,
      text: input.trim(),
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInput("");
    setShowEmojiPicker(false);
    scrollToBottom();

    // Simulate response after delay
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const responses = [
          "That sounds great! ",
          "I'd love that! ",
          "Awesome! ",
          "Perfect! ",
          "Sounds good to me! "
        ];
        const responseMessage = {
          id: messages.length + 2,
          text: responses[Math.floor(Math.random() * responses.length)],
          sender: "other",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, responseMessage]);
        setIsTyping(false);
        scrollToBottom();
      }, 2000);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const addEmoji = (emoji) => {
    setInput(input + emoji.symbol);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  const sendEmojiReaction = (emoji) => {
    // Send emoji as a reaction message
    const reactionMessage = {
      id: messages.length + 1,
      text: emoji.symbol,
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isEmoji: true
    };

    setMessages([...messages, reactionMessage]);
    setShowEmojiPicker(false);
    scrollToBottom();

    // Simulate response after delay
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const responses = [
          "That's cute! 😊",
          "Aww thanks! 🥰",
          "You're sweet! 😍",
          "Love that! ❤️"
        ];
        const responseMessage = {
          id: messages.length + 2,
          text: responses[Math.floor(Math.random() * responses.length)],
          sender: "other",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, responseMessage]);
        setIsTyping(false);
        scrollToBottom();
      }, 1500);
    }, 800);
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'faces': return '😊';
      case 'love': return '❤️';
      case 'gestures': return '👍';
      case 'fun': return '🎉';
      default: return '😊';
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setMessages(prev => [...prev, {
      id: prev.length + 1,
      image: imageUrl,
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    }]);

    // Auto-close menu after image upload
    setShowFeaturesMenu(false);
  };

  const openGallery = () => {
    fileInputRef.current.click();
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: false 
      });
      
      setCameraStream(stream);
      setShowCamera(true);
      setShowFeaturesMenu(false);
      
      console.log('Camera access granted');
      
    } catch (error) {
      console.error('Camera access denied:', error);
      alert('Camera access denied. Please allow camera permissions.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && cameraStream) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0);
      
      const imageUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(imageUrl);
      
      // Stop camera stream
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      
      console.log('Photo captured');
    }
  };

  const sendCapturedImage = () => {
    if (capturedImage) {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        image: capturedImage,
        sender: "me",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      }]);
      
      // Reset camera state
      setCapturedImage(null);
      setShowCamera(false);
      
      console.log('Captured image sent');
    }
  };

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setCapturedImage(null);
    setShowCamera(false);
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const audioUrl = URL.createObjectURL(file);

    setMessages(prev => [...prev, {
      id: prev.length + 1,
      audio: audioUrl,
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    }]);

    // Auto-close menu after audio upload
    setShowFeaturesMenu(false);
  };

  const shareLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          location: `📍 Location: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          sender: "me",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          })
        }]);

        // Auto-close menu after location share
        setShowFeaturesMenu(false);
        
        console.log('Location shared:', { latitude, longitude });
      },
      (error) => {
        console.error('Location access denied:', error);
        alert('Location access denied. Please allow location permissions.');
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  const formatTimestamp = (timestamp) => {
    return timestamp;
  };

  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-black text-white flex flex-col">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/chats")}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={user.image} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-700" 
                />
                {user.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold">
                    {user.name}, {user.age}
                  </h2>
                  {user.verified && (
                    <div className="w-4 h-4 bg-blue-500 rounded-full border border-black flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400">
                  {user.online ? "Active now" : user.lastSeen}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 options-menu-container">
            <button 
              onClick={() => navigate("/call")}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-all duration-300 hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </button>
            <button 
              onClick={() => navigate("/video-call")}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-all duration-300 hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v11.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            
            {/* Enhanced Three Dots Button */}
            <div className="relative">
              <button 
                onClick={() => setShowOptionsMenu(!showOptionsMenu)}
                className={`p-2 rounded-lg transition-all duration-300 relative overflow-hidden ${
                  showOptionsMenu 
                    ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 scale-110' 
                    : 'hover:bg-gray-800/50 hover:scale-110'
                }`}
              >
                <div className={`flex flex-col gap-1 transition-transform duration-300 ${showOptionsMenu ? 'scale-90' : ''}`}>
                  <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    showOptionsMenu ? 'bg-pink-500 scale-150' : 'bg-gray-400'
                  }`}></div>
                  <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 delay-75 ${
                    showOptionsMenu ? 'bg-purple-500 scale-150' : 'bg-gray-400'
                  }`}></div>
                  <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 delay-150 ${
                    showOptionsMenu ? 'bg-blue-500 scale-150' : 'bg-gray-400'
                  }`}></div>
                </div>
                
                {/* Animated Ring Effect */}
                {showOptionsMenu && (
                  <div className="absolute inset-0 rounded-lg border-2 border-pink-500 animate-ping"></div>
                )}
              </button>
              
              {/* Revolutionary Options Menu */}
              {showOptionsMenu && (
                <div className="absolute top-full right-0 mt-3 w-80 origin-top-right animate-in fade-in slide-in-from-top-5 duration-300">
                  {/* Menu Backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-900/90 to-black/90"></div>
                  </div>
                  
                  {/* Menu Content */}
                  <div className="relative p-6">
                    {/* Menu Header */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </div>
                        <h3 className="text-white font-semibold">More Options</h3>
                      </div>
                      <button 
                        onClick={() => setShowOptionsMenu(false)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    
                    {/* Menu Grid Layout */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* View Contact */}
                      <button 
                        onClick={handleViewContact}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-pink-500/50 hover:from-pink-500/10 hover:to-purple-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">View Contact</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                      
                      {/* Search */}
                      <button 
                        onClick={handleSearch}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 hover:from-purple-500/10 hover:to-pink-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">Search</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                      
                      {/* Clear Chat */}
                      <button 
                        onClick={handleClearChat}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-orange-500/50 hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">Clear Chat</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                      
                      {/* About */}
                      <button 
                        onClick={handleAbout}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-green-500/50 hover:from-green-500/10 hover:to-emerald-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">About</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                      
                      {/* Report */}
                      <button 
                        onClick={handleReport}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-yellow-500/50 hover:from-yellow-500/10 hover:to-amber-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">Report</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-yellow-500/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                      
                      {/* Block */}
                      <button 
                        onClick={handleBlock}
                        className="group relative p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-red-500/50 hover:from-red-500/10 hover:to-rose-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500/20 to-rose-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                          </div>
                          <span className="text-white text-sm font-medium">Block</span>
                        </div>
                        
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                      </button>
                    </div>
                    
                    {/* Menu Footer */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center">
                      <p className="text-xs text-gray-400">Swipe up for more options</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 pt-20 pb-32 overflow-y-auto px-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <img 
              src={user.image} 
              className="w-24 h-24 rounded-full object-cover border-4 border-gray-700 mb-4" 
            />
            <h3 className="text-xl font-semibold mb-2">Start a conversation with {user.name}</h3>
            <p className="text-gray-400 mb-6">Send a message to break the ice!</p>
            <div className="flex gap-2">
              <button className="bg-pink-500 hover:bg-pink-600 px-6 py-2 rounded-lg transition-colors">
                Say Hello
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 px-6 py-2 rounded-lg transition-colors">
                View Profile
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${
                  message.sender === "me" 
                    ? "bg-gradient-to-r from-pink-500 to-red-500 text-white" 
                    : message.sender === "system" && message.isError
                    ? "bg-red-500/20 border border-red-500/50 text-red-300"
                    : "bg-black/40 backdrop-blur-lg text-white border border-gray-700"
                } rounded-2xl px-4 py-3`}>
                  {message.image && (
                    <div className="mb-2">
                      <img src={message.image} alt="Shared" className="rounded-lg max-w-full" />
                    </div>
                  )}
                  {message.audio && (
                    <div className="mb-2 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">Voice Message</span>
                    </div>
                  )}
                  {message.location && (
                    <div className="mb-2">
                      <div className="flex items-center gap-2 text-sm">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>{message.location}</span>
                      </div>
                    </div>
                  )}
                  {message.isEmoji ? (
                    <div className="text-6xl animate-bounce">
                      {message.text}
                    </div>
                  ) : message.text && (
                    <p className={`text-sm leading-relaxed ${
                      message.sender === "system" && message.isError ? "font-medium" : ""
                    }`}>{message.text}</p>
                  )}
                  <p className={`text-xs mt-1 ${
                    message.sender === "me" ? "text-white/70" : 
                    message.sender === "system" && message.isError ? "text-red-200" : "text-gray-400"
                  }`}>
                    {formatTimestamp(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-black/40 backdrop-blur-lg text-white border border-gray-700 rounded-2xl px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/20 backdrop-blur-lg border-t border-gray-800">
        <div className="px-6 py-4">
          {/* Enhanced Categorized Emoji Picker */}
          {showEmojiPicker && (
            <div className="mb-3 p-4 bg-black/40 backdrop-blur-lg rounded-xl border border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-semibold">Send Emoji</h3>
                <button 
                  onClick={() => setShowEmojiPicker(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Category Tabs */}
              <div className="flex gap-2 mb-4 border-b border-gray-600">
                {Object.keys(emojiCategories).map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveEmojiCategory(category)}
                    className={`px-3 py-2 text-sm font-medium transition-all duration-200 border-b-2 ${
                      activeEmojiCategory === category
                        ? 'text-pink-400 border-pink-400 bg-pink-500/10'
                        : 'text-gray-400 border-transparent hover:text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    <span className="mr-2">{getCategoryIcon(category)}</span>
                    <span className="capitalize">{category}</span>
                  </button>
                ))}
              </div>
              
              {/* Emoji Grid */}
              <div className="grid grid-cols-8 gap-2 max-h-64 overflow-y-auto">
                {emojiCategories[activeEmojiCategory].map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => sendEmojiReaction(emoji)}
                    className="text-3xl hover:bg-gray-700 p-2 rounded-lg transition-all hover:scale-110 hover:shadow-lg"
                    title={emoji.name}
                  >
                    {emoji.symbol}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp Features Menu */}
          {showFeaturesMenu && (
            <div className="mb-3 bg-gray-900/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700 max-h-64 overflow-y-auto">
              <div className="divide-y divide-gray-700">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-800 transition-colors"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-300 font-medium">Gallery</span>
                </button>
                
                <button 
                  onClick={openCamera}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-800 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-300 font-medium">Camera</span>
                </button>
                
                <button 
                  onClick={() => audioInputRef.current?.click()}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-800 transition-colors"
                >
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-300 font-medium">Audio</span>
                </button>
                
                <button 
                  onClick={shareLocation}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-800 transition-colors"
                >
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-300 font-medium">Location</span>
                </button>
              
              </div> 
            
            <button 
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-3 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        )}

          <div className="flex items-end gap-3">
            <button 
              onClick={() => setShowFeaturesMenu(!showFeaturesMenu)}
              className="p-3 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="w-full bg-black/40 backdrop-blur-lg text-white px-4 py-3 rounded-xl border border-gray-700 focus:border-pink-500 focus:outline-none resize-none placeholder-gray-400"
                rows={1}
                style={{minHeight: '48px', maxHeight: '120px'}}
              />
            </div>
            
            <button 
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-3 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            
            <button 
              onClick={sendMessage}
              disabled={!input.trim()}
              className="p-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg hover:from-pink-600 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Camera</h3>
              <button 
                onClick={closeCamera}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {!capturedImage ? (
              <>
                <video 
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-lg mb-4 bg-black"
                  style={{ display: cameraStream ? 'block' : 'none' }}
                />
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={capturePhoto}
                    className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Capture
                  </button>
                </div>
              </>
            ) : (
              <>
                <img 
                  src={capturedImage} 
                  alt="Captured photo" 
                  className="w-full rounded-lg mb-4"
                />
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => setCapturedImage(null)}
                    className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Retake
                  </button>
                  <button 
                    onClick={sendCapturedImage}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Send
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      
      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden"
      />
      
      {/* Hidden Audio Input */}
      <input
        type="file"
        accept="audio/*"
        ref={audioInputRef}
        onChange={handleAudioUpload}
        className="hidden"
      />

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 w-80 border border-gray-700">
            <div className="flex items-center gap-4 mb-4">
              <img src={user.image} className="w-16 h-16 rounded-full" alt={user.name} />
              <div>
                <h3 className="text-xl font-bold text-white">{user.name}</h3>
                <p className="text-gray-400">{user.age} years old</p>
              </div>
            </div>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{user.job}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{user.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{user.online ? "Online" : user.lastSeen}</span>
              </div>
            </div>
            <button 
              onClick={() => setShowContactModal(false)}
              className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 w-96 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Search Messages</h3>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search in chat..."
              className="w-full bg-black/40 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-pink-500 focus:outline-none mb-4"
            />
            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredMessages.length > 0 ? (
                filteredMessages.map(msg => (
                  <div key={msg.id} className="bg-black/40 p-3 rounded-lg">
                    <p className="text-white text-sm">{msg.text}</p>
                    <p className="text-gray-400 text-xs mt-1">{msg.timestamp}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-4">No messages found</p>
              )}
            </div>
            <button 
              onClick={() => setShowSearchModal(false)}
              className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* About Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 w-80 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">About {user.name}</h3>
            <div className="space-y-3 text-gray-300">
              <div>
                <span className="text-gray-400">Name:</span>
                <span className="ml-2 text-white">{user.name}</span>
              </div>
              <div>
                <span className="text-gray-400">Age:</span>
                <span className="ml-2 text-white">{user.age}</span>
              </div>
              <div>
                <span className="text-gray-400">Job:</span>
                <span className="ml-2 text-white">{user.job}</span>
              </div>
              <div>
                <span className="text-gray-400">Location:</span>
                <span className="ml-2 text-white">{user.location}</span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className="ml-2 text-white">{user.online ? "Online" : user.lastSeen}</span>
              </div>
              <div>
                <span className="text-gray-400">Verified:</span>
                <span className="ml-2 text-white">{user.verified ? "✅ Verified" : "Not Verified"}</span>
              </div>
            </div>
            <button 
              onClick={() => setShowAboutModal(false)}
              className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 w-80 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Report {user.name}</h3>
            <p className="text-gray-400 mb-4">Please select a reason for reporting:</p>
            <div className="space-y-2">
              {["Inappropriate behavior", "Spam", "Fake profile", "Harassment", "Other"].map(reason => (
                <label key={reason} className="flex items-center gap-3 text-white cursor-pointer">
                  <input
                    type="radio"
                    name="reportReason"
                    value={reason}
                    checked={reportReason === reason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="text-pink-500"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowReportModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmitReport}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWindow;