import { Injectable } from '@nestjs/common';

@Injectable()
export class PowerService {
  supplyPower(watt: number) {
    console.log(`there is ${watt} powers`);
  }
}
