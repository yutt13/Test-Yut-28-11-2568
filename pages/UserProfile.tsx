import { View, Text, Image, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

const UserProfile = () => {
  // เตรียม State สำหรับรับข้อมูล (แยก field ตามที่คุณต้องการ)
  const [user, setUser] = useState({
    username: 'loading_user',
    firstName: 'ยุทธนา',
    lastName: 'จิตพานิช',
    email: 'yutthanaa13@email.com',
    image: 'https://scontent.fbkk29-8.fna.fbcdn.net/v/t39.30808-6/481899994_3831383863749305_8032495754406243494_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEBceowF7JxrgdgFsyXyLp5bTNjLTp1bgltM2MtOnVuCQNK-Z3sCrdo1l13k6CklCRNcuHHWjKqBiDpvv7O705X&_nc_ohc=XXLaFC-LtsgQ7kNvwHiPsHF&_nc_oc=AdnsWn3Lrl2t8xtiFjyF9LLeiSy5-HXtu8tl4uoTt7beii7I6zfq_vgQbUaDw8lbeSI&_nc_zt=23&_nc_ht=scontent.fbkk29-8.fna&_nc_gid=qiCow9WFegTdOvsciDWfCg&oh=00_AfiZAy61LYO1mshD_fAnXBtI74vYHRk3PgIs5jafAgtPHA&oe=692E41D5', // ถ้ามี url ใส่ string ได้เลย เช่น 'https://i.pravatar.cc/300'
  });

  return (
    <SafeAreaView className="flex-1 bg-[#F5EFFF]">
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', paddingTop: 40 }}>
        
        {/* 1. ส่วนรูปโปรไฟล์ (Profile Image) */}
        <View className="mb-8 relative">
          <View className="w-36 h-36 rounded-full bg-white p-1 border-4 border-[#A294F9] justify-center items-center overflow-hidden shadow-sm">
            {user.image ? (
              <Image 
                source={{ uri: user.image }} 
                className="w-full h-full rounded-full"
              />
            ) : (
              // กรณีไม่มีรูป แสดง icon แทน
              <View className="w-full h-full bg-[#E5D9F2] justify-center items-center">
                <Ionicons name="person" size={64} color="#A294F9" />
              </View>
            )}
          </View>
          {/* ไอคอนสถานะ Online (ตกแต่ง) */}
          <View className="absolute bottom-2 right-2 w-8 h-8 bg-[#A294F9] rounded-full border-4 border-[#F5EFFF] justify-center items-center">
             <Ionicons name="checkmark" size={16} color="white" />
          </View>
        </View>

        {/* 2. การ์ดแสดงข้อมูล (Info Card) */}
        <View className="w-[90%] bg-white rounded-3xl p-6 shadow-sm border border-[#E5D9F2]">
          
          <Text className="text-xl font-bold text-gray-800 mb-6 text-center">ข้อมูลส่วนตัว</Text>

          {/* Username */}
          <View className="mb-4">
            <Text className="text-xs text-gray-400 font-bold uppercase mb-1 ml-1">Username</Text>
            <View className="flex-row items-center bg-[#F5EFFF] p-3 rounded-xl border border-[#CDC1FF]">
              <Ionicons name="at" size={20} color="#A294F9" style={{ marginRight: 10 }} />
              <Text className="text-gray-700 font-medium text-lg">{user.username}</Text>
            </View>
          </View>

          {/* ชื่อ - นามสกุล */}
          <View className="mb-4">
            <Text className="text-xs text-gray-400 font-bold uppercase mb-1 ml-1">ชื่อ - นามสกุล</Text>
            <View className="flex-row items-center bg-[#F5EFFF] p-3 rounded-xl border border-[#CDC1FF]">
              <Ionicons name="person-outline" size={20} color="#A294F9" style={{ marginRight: 10 }} />
              <Text className="text-gray-700 font-medium text-lg">
                {user.firstName} {user.lastName}
              </Text>
            </View>
          </View>

          {/* Email */}
          <View className="mb-2">
            <Text className="text-xs text-gray-400 font-bold uppercase mb-1 ml-1">อีเมล</Text>
            <View className="flex-row items-center bg-[#F5EFFF] p-3 rounded-xl border border-[#CDC1FF]">
              <Ionicons name="mail-outline" size={20} color="#A294F9" style={{ marginRight: 10 }} />
              <Text className="text-gray-700 font-medium text-lg">{user.email}</Text>
            </View>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default UserProfile