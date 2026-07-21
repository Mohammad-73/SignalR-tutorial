import { showNotification } from "@/store/notification.store";
import { SignalRMessage } from "@/types/signalR.interface";
import * as signalR from "@microsoft/signalr";

export let connection: signalR.HubConnection | null = null;

export const startSignalRConnection = async (token: string) => {
  if (connection) return;

  connection = new signalR.HubConnectionBuilder()
    .withUrl("https://localhost:7142/messageHub", {
      accessTokenFactory: () => token,
    })
    .build();

  try {
    await connection.start();
    console.log("SignalR connected");
  } catch (err) {
    console.error("SignalR connection error:", err);
  }

  connection.on("UserReceiveMessage", (model: SignalRMessage) => {
    showNotification([
      {
        message: model.message,
        type: "info",
        duration: 5000,
      },
    ]);
  });
};
